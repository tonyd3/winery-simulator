import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  act,
  newGame,
  serialize,
  deserialize,
  upkeep,
  harvestQuality,
} from '../src/game.ts';
import { people, candidates, roles, level } from '../src/staff.ts';
const start = (seed = 77) => act(newGame(), { type: 'openHiring', seed });
test('256 distinct profiles are reachable without repeats in each seeded rotation', () => {
  const a = start(),
    b = start(42);
  assert.equal(new Set(people.map((p) => p.name)).size, 256);
  for (const role of roles) {
    assert.notDeepEqual(candidates(a, role), candidates(b, role));
    assert.deepEqual(
      candidates(a, role),
      candidates(deserialize(serialize(a)), role),
    );
    let s = a;
    const seen = new Set<number>();
    for (let i = 0; i < 16; i++) {
      for (const p of candidates(s, role)) seen.add(p.id);
      s = act(s, { type: 'scout' });
    }
    assert.equal(seen.size, 64);
  }
});
test('staff bill wages, obey pick thresholds, gain experience and leave the active estate unchanged', () => {
  let s = start();
  const p = candidates(s, 'Vineyard manager')[0];
  const hire = { type: 'hire', id: p.id, estate: 1 } as const;
  const bill = upkeep(s);
  s = act(s, hire);
  assert.equal(upkeep(s), bill + p.salary);
  assert.throws(() => act(s, hire));
  assert.throws(() =>
    act(s, { type: 'delegate', id: p.id, tend: 98, pick: 100 }),
  );
  s = act(s, { type: 'delegate', id: p.id, tend: 100, pick: 80 });
  const quality = harvestQuality(s, s.plots[0]);
  assert.ok(quality > 60);
  s = act(s, { type: 'advance' });
  assert.equal(s.grapes[0].parcel?.id, 1);
  assert.equal(s.grapes[0].harvest?.health, 100);
  assert.ok(s.pendingEvents);
  assert.equal(level(s.staff!.team[0], 18), p.level + 1);
  assert.equal(
    upkeep(act(deserialize(serialize(s)), { type: 'dismissStaff', id: p.id })),
    bill,
  );
});
test('a director manages only the assigned regional property', () => {
  let s = start();
  const id = candidates(s, 'Estate director')[0].id;
  assert.throws(() => act(s, { type: 'hire', id, estate: 1 }));
  s.cash = 1e6;
  s = act(s, { type: 'acquireEstate', name: 'River', region: 'mosel' });
  s = act(s, { type: 'plant', id: 25, variety: 'merlot' });
  s.plots.find((p) => p.id === 25)!.growth = 100;
  s = act(s, { type: 'visitEstate', id: 1 });
  s = act(s, { type: 'hire', id, estate: 2 });
  s = act(s, { type: 'delegate', id, tend: 0, pick: 95 });
  s = act(s, { type: 'advance' });
  assert.equal(s.activeEstate, 1);
  assert.deepEqual(
    s.grapes.map((g) => g.estateId),
    [2],
  );
});

test('winemaker experience affects the matching fruit in new batches only', () => {
  let s = start();
  const person = candidates(s, 'Winemaker')[0];
  s = act(s, { type: 'hire', id: person.id, estate: 1 });
  s.plots[0].variety = person.color === 'White' ? 'sauvignon' : 'merlot';
  s = act(s, { type: 'harvest', id: 1 });
  const g = s.grapes[0];
  s = act(s, { type: 'ferment', id: g.id, oak: false });
  s = act(s, { type: 'dismissStaff', id: person.id });
  assert.equal(s.batches[0].quality, g.quality + person.level);
});
