import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, newGame, serialize, deserialize, upkeep } from '../src/game.ts';
import { stockWine } from './helpers.ts';
test('loan principal stays out of revenue and early settlement waives interest', () => {
  let s = act(newGame(), { type: 'finance', kind: 'working' });
  assert.equal(s.cash, 18500);
  assert.equal(upkeep(s), 435);
  assert.throws(() => act(s, { type: 'finance', kind: 'equipment' }));
  s = act(deserialize(serialize(s)), { type: 'advance' });
  assert.equal(s.cash, 18065);
  assert.equal(s.bank?.loan?.left, 23);
  s = act(s, { type: 'settleLoan' });
  assert.equal(s.cash, 12315);
  assert.equal(s.finance!.totals.financing, 0);
  assert.equal(s.finance!.totals.operating, 18500);
  assert.equal(s.stats.revenue, 0);
  assert.throws(() => act(s, { type: 'settleLoan' }));
});
test('a financed tank uses a bay, gets paid off and respects credit limits', () => {
  let s = newGame();
  assert.throws(() => act(s, { type: 'finance', kind: 'mortgage' }));
  s = act(s, { type: 'finance', kind: 'equipment' });
  assert.equal(s.cellar.tanks.length, 3);
  assert.equal(s.cash, 12500);
  assert.equal(s.finance?.totals.investment, 120000);
  for (let i = 0; i < 12; i++) s = act(s, { type: 'advance' });
  assert.equal(s.bank?.loan, null);
  assert.equal(s.cash, 12500 - 12 * (160 + 108));
  assert.equal(upkeep(s), 160);
  s.plots[3].owned = true;
  s = act(s, { type: 'finance', kind: 'mortgage' });
  s.cash = 200;
  assert.ok(act(s, { type: 'advance' }).bankruptcy);
});
test('partner gets a share of actual shop sales until buyout', () => {
  let s = act(stockWine(), { type: 'partner', join: true });
  s = act(s, { type: 'list', id: s.wines[0].id });
  s = act(s, { type: 'advance' });
  assert.ok(s.stats.sold > 0);
  assert.equal(s.bank!.distributions, Math.round(s.stats.revenue * 0.1));
  assert.equal(act(s, { type: 'partner', join: false }).bank?.partner, false);
});

test('partial final payments separate loan principal from operating expenses', () => {
  const s = act(newGame(), { type: 'finance', kind: 'working' });
  s.cash = 300;
  const end = deserialize(serialize(act(s, { type: 'advance' })));
  assert.equal(end.bankruptcy?.unpaid, 135);
  assert.equal(end.cash, 0);
  assert.equal(end.finance?.totals.operating, 18500);
  assert.equal(end.finance?.totals.financing, (6000 - 115) * 100);
  assert.equal(end.ledger[0].amount, -115);
});
