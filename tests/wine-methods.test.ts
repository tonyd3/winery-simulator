import { fitsStyle } from '../src/houseStyle.ts';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  newGame,
  act,
  deserialize,
  serialize,
  fermentationPlan,
  retailPrice,
} from '../src/game.ts';
import { methods, routes } from '../src/wineMethods.ts';
import { marketConditions } from '../src/market.ts';
import { bottleBatch } from './helpers.ts';
import { planBlend } from '../src/blendPlanning.ts';
import { volume } from '../src/winemaking.ts';
import { vinificationStage } from '../src/cellarTechniques.ts';
const harvest = () => {
  const s = newGame();
  s.plots[0].growth = 100;
  s.plots[0].health = 100;
  return act(s, { type: 'harvest', id: 1 });
};
for (const method of methods)
  test(
    method +
      ' uses its own equipment, time, yield and bottle art through reload',
    () => {
      let s = harvest();
      const g = s.grapes[0],
        route = routes[method];
      const plan = fermentationPlan(s, g.kg, false, [], undefined, method);
      assert.equal(plan.cost, (140 + route.rent) * 2);
      const buy = { type: 'buyMethod', method } as const;
      s = act(s, buy);
      assert.throws(() => act(s, buy));
      const cash = s.cash;
      s = act(s, { type: 'ferment', id: g.id, oak: false, method });
      assert.equal(s.cash, cash - 280);
      const id = s.batches[0].id;
      assert.equal(s.batches[0].remaining, 2 + route.weeks);
      for (let i = 0; i < 2 + route.weeks; i++) {
        if (i === 2) assert.equal(vinificationStage(s.batches[0]), route.stage);
        assert.throws(() => act(s, { type: 'reserve', id }));
        s = act(deserialize(serialize(s)), { type: 'advance' });
      }
      s = deserialize(serialize(bottleBatch(s, id)));
      const w = s.wines[0];
      assert.equal(w.bottles, method === 'dessert' ? 252 : 336);
      assert.equal(w.design.method, method);
      assert.ok(fitsStyle(s, w, method));
      assert.ok(!fitsStyle(s, w, 'elegant'));
      assert.equal(w.components[0].method, method);
      assert.ok(w.tasting?.palate.includes(route.palate));
      assert.equal(
        retailPrice(w, s) - retailPrice({ quality: w.quality }, s),
        route.premium,
      );
      const summer = marketConditions(w, { ...s, week: 4 }).season;
      const winter = marketConditions(w, { ...s, week: 11 }).season;
      assert.equal(summer > winter, method === 'rose');
    },
  );
test('special releases respect grapes, ripeness and compatibility', () => {
  let s = harvest();
  const g = s.grapes[0];
  const start = { type: 'ferment', id: g.id, oak: false } as const;
  g.harvest!.ripeness = 88;
  assert.throws(() => act(s, { ...start, method: 'dessert' }));
  g.variety = 'sauvignon';
  assert.throws(() => act(s, { ...start, method: 'rose' }));
  g.variety = 'merlot';
  s = act(s, { ...start, method: 'rose', liters: 126 });
  s = act(s, start);
  for (let i = 0; i < 3; i++) s = act(s, { type: 'advance' });
  for (const b of s.batches) s = act(s, { type: 'reserve', id: b.id });
  assert.throws(
    () =>
      planBlend(
        s.reserves,
        s.reserves.map((r) => ({ id: r.id, ml: volume(r.components) })),
      ),
    /same production method/,
  );
});

test('manual and automatic transfers report the actual dessert wine yield', () => {
  let s = harvest();
  s = act(s, {
    type: 'ferment',
    id: s.grapes[0].id,
    oak: false,
    method: 'dessert',
  });
  const id = s.batches[0].id;
  while (s.batches[0].remaining) s = act(s, { type: 'advance' });
  const manual = act(s, { type: 'reserve', id });
  assert.equal(volume(manual.reserves[0].components), 189000);
  assert.match(
    manual.log[0].text,
    /189 L of Merlot Dessert moved into reserves/,
  );

  const weeks = s.batches[0].maturationProfile!.routes.oak.readyFrom;
  s = act(s, {
    type: 'age',
    id,
    vessel: 'oak',
    targetWeeks: weeks,
    autoTransfer: true,
  });
  for (let week = 0; week < weeks; week++)
    s = act(deserialize(serialize(s)), { type: 'advance' });
  assert.equal(volume(s.reserves[0].components), 189000);
  assert.equal(s.events[0].text, manual.log[0].text);
  assert.ok(
    !s.events.some(
      (e) => e.week === s.week && e.text.includes('ready to release'),
    ),
  );
});
