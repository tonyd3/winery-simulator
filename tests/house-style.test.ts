import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, serialize, deserialize } from '../src/game.ts';
import { stockWine } from './helpers.ts';
import { fitsStyle, styleDemand } from '../src/houseStyle.ts';
test('house style changes shop demand and earns followers only from matching sales', () => {
  let s = stockWine();
  const w = s.wines[0];
  w.price = 24;
  w.listed = true;
  w.shelfSpace = 60;
  assert.equal(fitsStyle(s, w, 'crisp'), false);
  assert.equal(styleDemand(s, w), 1);
  s = act(s, { type: 'signature', style: 'table' });
  assert.equal(styleDemand(s, w), 1.1);
  assert.equal(styleDemand(s, { ...w, price: 26 }), 1);
  assert.throws(() => act(s, { type: 'signature', style: 'bold' }));
  s = deserialize(serialize(act(s, { type: 'advance' })));
  assert.ok(s.stats.sold > 0);
  assert.equal(s.signature?.followers, s.stats.sold);
  s.week += 12;
  assert.equal(
    act(s, { type: 'signature', style: 'bold' }).signature?.followers,
    0,
  );
});
