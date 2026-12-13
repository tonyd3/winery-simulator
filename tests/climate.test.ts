import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  newGame,
  act,
  harvestYield,
  growingSeason,
  serialize,
  deserialize,
  retailPrice,
} from '../src/game.ts';
import { stockWine } from './helpers.ts';
test('named regional years leave a picking decision and a frozen record', () => {
  const s = newGame();
  const years = Array.from({ length: 200 }, (_, i) =>
    growingSeason(i + 1, 'bordeaux'),
  );
  assert.equal(new Set(years).size, 5);
  s.week = years.indexOf('storm') * 12 + 7;
  s.plots[0].health = 100;
  const early = harvestYield(s, s.plots[0]);
  const picked = act(s, { type: 'harvest', id: 1 });
  s.week++;
  assert.equal(harvestYield(s, s.plots[0]), Math.round(early * 0.8));
  assert.equal(
    deserialize(serialize(picked)).grapes[0].harvest?.season,
    'storm',
  );
});
test('collector premiums follow vintage age and blend shares', () => {
  const s = stockWine();
  const w = s.wines[0];
  w.components[0].harvest = {
    season: 'legendary',
    health: 95,
    ripeness: 99,
    sunExposure: 0.8,
  };
  const price = retailPrice(w, s);
  s.week = 37;
  assert.equal(retailPrice(w, s), Math.round(price * 1.25));
});
