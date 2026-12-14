import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, serialize, deserialize, weeklyKnowledge } from '../src/game.ts';
import { stockWine } from './helpers.ts';
import { incoming, letters } from '../src/invitations.ts';
test('letters offer separate decisions and cannot spend personal stock or pay twice', () => {
  let s = stockWine();
  s.week = 8;
  s = act(s, { type: 'advance' });
  s = deserialize(serialize(s));
  const id = s.wines[0].id;
  const order = { type: 'reply', index: 0, option: 0, wine: id } as const;
  assert.throws(() =>
    act(act(s, { type: 'collectWine', id, bottles: 70 }), order),
  );
  const paid = act(s, order);
  assert.equal(paid.stats.sold, 36);
  assert.equal(paid.cash, s.cash + 1368);
  assert.throws(() => act(paid, order));
  assert.equal(act(s, { ...order, option: 1 }).reputation, s.reputation + 3);
  for (let i = 0; i < 3; i++) s = act(s, { type: 'advance' });
  assert.equal(s.invitation, undefined);
});
test('event benefits expire after six weeks and gifted stock is never sale income', () => {
  let s = stockWine();
  s.week = 20;
  s = act(s, { type: 'advance' });
  s = act(s, { type: 'reply', index: 2, option: 0, wine: s.wines[0].id });
  assert.equal(s.stats.sold, 0);
  assert.equal(s.wines[0].opened, 18);
  s = deserialize(serialize(s));
  for (let i = 0; i < 6; i++) s = act(s, { type: 'advance' });
  assert.equal(s.benefit, undefined);
  const base = weeklyKnowledge(s);
  s = act(s, { type: 'reply', index: 3, option: 1 });
  const start = s.knowledge;
  for (let i = 0; i < 6; i++) s = act(s, { type: 'advance' });
  assert.equal(s.knowledge - start, (base + 10) * 6);
  assert.equal(
    new Set(letters.map((_, i) => incoming({ ...s, week: 9 + 6 * i })?.index))
      .size,
    letters.length,
  );
});
