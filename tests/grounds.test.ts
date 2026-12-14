import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, newGame, serialize, deserialize, upkeep } from '../src/game.ts';
import { original } from '../src/grounds.ts';
test('estate decor is scoped, billed once and independent of productive equipment', () => {
  let s = newGame();
  s.cash = 400000;
  s = act(s, { type: 'acquireEstate', region: 'napa', name: 'Orchard' });
  const before = s,
    decor = { roof: 1, gate: 2, court: 1, garden: 2, annex: 1 };
  const apply = { type: 'renovate', estate: 2, decor } as const;
  s = act(s, apply);
  assert.equal(before.cash - s.cash, 2200);
  assert.equal(upkeep(s), upkeep(before));
  assert.deepEqual(s.cellar, before.cellar);
  assert.equal(act(s, apply).cash, s.cash);
  s = deserialize(serialize(s));
  assert.deepEqual(s.estates[1].decor, decor);
  assert.equal(s.estates[0].decor, undefined);
  assert.throws(() => act(s, { ...apply, estate: 1 }));
  assert.throws(() => act(s, { ...apply, decor: { ...decor, gate: 8 } }));
  assert.equal(act(s, { ...apply, decor: original }).cash, s.cash);
});
