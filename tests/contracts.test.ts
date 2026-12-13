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

test('repeat clients commission exclusive menus and keep their tier through export', () => {
  let s = stockWine(82, 400);
  const id = s.wines[0].id;
  for (let year = 1; year <= 3; year++) {
    s = act(s, { type: 'acceptOrder', buyer: 0 });
    s = act(s, { type: 'deliverOrder', buyer: 0, id });
    while (s.week <= year * 12) s = act(s, { type: 'advance' });
  }
  s = deserialize(serialize(s));
  assert.match(offer(s, 0).brief, /Chef/);
  assert.equal(offer(s, 0).total, 84 * 32 + 250);
  s = act(s, { type: 'acceptOrder', buyer: 0 });
  s.wines[0].quality = 70;
  assert.throws(() => act(s, { type: 'deliverOrder', buyer: 0, id }));
});
