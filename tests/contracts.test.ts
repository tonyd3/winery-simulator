import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, deserialize, serialize } from '../src/game.ts';
import { stockWine } from './helpers.ts';
import { offer } from '../src/contracts.ts';
test('a buyer takes only selling stock and rewards repeat business', () => {
  let s = stockWine();
  const id = s.wines[0].id;
  const send = { type: 'deliverOrder', buyer: 0, id } as const;
  assert.throws(() => act(s, send));
  s = act(s, { type: 'acceptOrder', buyer: 0 });
  assert.throws(() =>
    act(act(s, { type: 'collectWine', id, bottles: 53 }), send),
  );
  const cash = s.cash;
  s = act(deserialize(serialize(s)), send);
  assert.equal(s.cash, cash + 1248);
  assert.equal(s.wines[0].accounts?.sold, 48);
  assert.equal(s.stats.sold, 48);
  assert.throws(() => act(s, send));
  while (s.week < 13) s = act(s, { type: 'advance' });
  assert.equal(offer(s, 0).total, 60 * 28);
  s = act(s, { type: 'acceptOrder', buyer: 0 });
  while (s.week < 24) s = act(s, { type: 'advance' });
  assert.equal(offer(s, 0).status, 'missed');
  assert.equal(offer(s, 0).loyalty, 0);
});
