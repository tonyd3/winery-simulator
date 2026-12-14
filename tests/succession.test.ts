import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  act,
  serialize,
  deserialize,
  newGame,
  harvestQuality,
} from '../src/game.ts';
import { candidates } from '../src/staff.ts';
import { lesson } from '../src/lineage.ts';
import { stockWine } from './helpers.ts';
const nomination = {
  type: 'nominate',
  name: 'Jean',
  founder: 'Joelle',
} as const;
test('one lesson per year and only real work since nomination count', () => {
  let s = act(stockWine(), nomination);
  assert.throws(() => act(s, nomination));
  assert.throws(() => act(s, { type: 'lesson', path: 'cellar' }));
  assert.throws(() => act(s, { type: 'handover', path: 'cellar', note: '' }));
  s = act(s, { type: 'harvest', id: 1 });
  s = act(s, { type: 'lesson', path: 'vineyard' });
  s = act(s, { type: 'wholesale', id: s.wines[0].id });
  assert.throws(() => act(s, { type: 'lesson', path: 'trade' }));
  s.week = 13;
  s = act(s, { type: 'lesson', path: 'trade' });
  assert.equal(deserialize(serialize(s)).family?.heir?.lessons.length, 2);
  assert.throws(() => act(s, { type: 'lesson', path: 'trade' }));
});
test('winter succession freezes a family label while preserving inventory, debt and the old estate', () => {
  let s = act(newGame(), nomination);
  s = act(s, { type: 'finance', kind: 'working' });
  s = act(s, { type: 'harvest', id: 1 });
  s = act(s, { type: 'lesson', path: 'vineyard' });
  s = act(s, { type: 'ferment', id: s.grapes[0].id, oak: false });
  for (let i = 0; i < 2; i++) s = act(s, { type: 'advance' });
  s = act(s, { type: 'reserve', id: s.batches[0].id });
  s = act(s, {
    type: 'bottle',
    id: s.reserves[0].id,
    bottles: 200,
    line: {
      name: 'House red',
      design: { style: 'estate', bottle: 'rounded', color: 'ochre' },
    },
  });
  const wine = s.wines[0].id;
  s = act(s, { type: 'acceptOrder', buyer: 0 });
  s = act(s, { type: 'deliverOrder', buyer: 0, id: wine });
  s.week = 13;
  s = act(s, { type: 'lesson', path: 'trade' });
  s.week = 25;
  s = act(s, { type: 'lesson', path: 'cellar' });
  const change = {
    type: 'handover',
    path: 'vineyard',
    wine,
    note: 'Remember the South slope.',
  } as const;
  assert.throws(() => act(s, change));
  s.week = 34;
  const next = deserialize(serialize(act(s, change)));
  assert.equal(next.family?.head.name, 'Jean');
  assert.equal(next.family?.history[0].results.sold, 48);
  assert.equal(next.family?.history[0].bottle?.name, 'House red');
  assert.deepEqual(next.bank, s.bank);
  assert.deepEqual(next.wines, s.wines);
  assert.equal(next.cash, s.cash);
  assert.equal(
    harvestQuality(next, next.plots[0]),
    harvestQuality(s, s.plots[0]) + 2,
  );
  assert.throws(() => act(next, change));
  const again = act(next, { type: 'nominate', name: 'Nora' });
  assert.equal(lesson(again, 'cellar').achieved, 0);
});

test('a promoted winemaker teaches at no cost and incomplete work cannot be imported as completed', () => {
  let s = act(newGame(), { type: 'openHiring', seed: 74 });
  const teacher = candidates(s, 'Winemaker')[0];
  s = act(s, { type: 'hire', id: teacher.id, estate: 1 });
  s.week += 12;
  s.stats.best = 92;
  s.stats.revenue = 1029.75;
  s = act(s, { type: 'promote', id: teacher.id });
  s = act(s, nomination);
  s.stats.bottled += 60;
  const cost = s.cash;
  s = deserialize(serialize(act(s, { type: 'lesson', path: 'cellar' })));
  assert.equal(s.cash, cost);
  assert.equal(s.family?.heir?.lessons[0].mentor, teacher.name);
  s.stats.bottled--;
  assert.throws(() => deserialize(serialize(s)));
});
