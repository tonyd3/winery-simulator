import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, serialize, deserialize } from '../src/game.ts';
import { stockWine } from './helpers.ts';
test('annual cup takes one paid entry, persists standings after sellout and reopens in spring', () => {
  let s = stockWine(100);
  const id = s.wines[0].id;
  const enter = { type: 'enterCup', category: 'Best varietal', id } as const;
  assert.throws(() => act(s, { ...enter, category: 'Best blend' }));
  s = act(s, enter);
  assert.equal(s.wines[0].accounts?.promotionCents, 22000);
  assert.throws(() => act(s, enter));
  s = act(s, { type: 'wholesale', id });
  while (s.week < 11) s = act(s, { type: 'advance' });
  const a = act(s, { type: 'advance' });
  assert.deepEqual(a, act(deserialize(serialize(s)), { type: 'advance' }));
  assert.equal(a.cups?.[0].standings?.[0].home, true);
  assert.equal(a.reputation, s.reputation + 15);
  assert.throws(() => act(a, enter));
  assert.deepEqual(
    deserialize(serialize(act(a, { type: 'advance' }))).cups,
    a.cups,
  );
});
