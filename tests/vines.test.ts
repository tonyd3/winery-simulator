import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  act,
  newGame,
  harvestQuality,
  harvestYield,
  serialize,
  deserialize,
} from '../src/game.ts';
import { vineStage } from '../src/vines.ts';
test('twelve winters unlock heritage, and replacing vines clears history but preserves harvested lots', () => {
  let s = newGame();
  s.cash = 1e6;
  const designate = { type: 'heritageParcel', id: 1 } as const;
  assert.throws(() => act(s, designate));
  while (s.week < 12 * 12 + 7) s = act(s, { type: 'advance' });
  const p = s.plots[0];
  p.growth = 100;
  p.health = 100;
  assert.equal(vineStage(p).name, 'Old vines');
  const h = act(s, designate);
  assert.ok(harvestYield(h, h.plots[0]) < harvestYield(s, p));
  assert.equal(harvestQuality(h, h.plots[0]), harvestQuality(s, p) + 2);
  s = act(h, { type: 'harvest', id: 1 });
  assert.equal(s.plots[0].vines?.picks, 1);
  s = act(s, { type: 'uproot', id: 1 });
  s = deserialize(
    serialize(act(s, { type: 'plant', id: 1, variety: 'merlot' })),
  );
  assert.equal(s.grapes[0].harvest?.oldVines, 'heritage');
  assert.equal(vineStage(s.plots[0]).name, 'Young vines');
  assert.equal(s.plots[0].vines?.picks, 0);
  assert.throws(() => act(s, designate));
});
