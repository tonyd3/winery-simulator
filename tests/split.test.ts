import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  act,
  newGame,
  serialize,
  deserialize,
  grapeLiters,
} from '../src/game.ts';
import { bottleBatch } from './helpers.ts';
test('intentional half lots retain origin and deadline, split cost, use independent recipes and compare after reload', () => {
  let s = act(act(newGame(), { type: 'tend', id: 1 }), {
    type: 'harvest',
    id: 1,
  });
  const g = s.grapes[0];
  const ferment = { type: 'ferment', id: g.id, oak: false } as const;
  for (const liters of [0, -1, 253, 2.5])
    assert.throws(() => act(s, { ...ferment, liters }));
  s = act(s, { ...ferment, liters: 126 });
  assert.equal(s.grapes[0].picked, g.picked);
  assert.equal(grapeLiters(s.grapes[0].kg), 126);
  s = act(deserialize(serialize(s)), { ...ferment, oak: true });
  assert.deepEqual(
    s.batches.map((b) => b.liters),
    [126, 126],
  );
  assert.equal(
    s.batches.reduce((n, b) => n + b.directCostCents!, 0),
    g.directCostCents! + 46000,
  );
  assert.equal(s.grapes.length, 0);
  s = act(act(s, { type: 'advance' }), { type: 'advance' });
  for (const b of s.batches) s = bottleBatch(s, b.id);
  assert.deepEqual(
    deserialize(serialize(s)).wines.map((w) => [
      w.components[0].splitLot,
      w.components[0].fermentation,
    ]),
    [
      [g.id, 'steel'],
      [g.id, 'oak'],
    ],
  );
});
