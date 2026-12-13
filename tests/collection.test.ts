import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, serialize, deserialize, wineSales } from '../src/game.ts';
import { stockWine } from './helpers.ts';
import { releaseFacts } from '../src/finance.ts';
import { bid } from '../src/collection.ts';

test('opening private wine consumes cost and capacity, never a sale', () => {
  let s = stockWine();
  const id = s.wines[0].id;
  const open = { type: 'openFlight', ids: [id] } as const;
  assert.throws(() => act(s, open));
  s = act(s, { type: 'collectWine', id, bottles: 2 });
  assert.throws(() => act(s, { type: 'openFlight', ids: [id, id] }));
  const after = deserialize(
    serialize(act(s, { ...open, occasion: 'Founding dinner' })),
  );
  assert.match(
    after.vintageJournal!.chapters.at(-1)!.moments[0].text,
    /Founding dinner/,
  );
  assert.equal(after.wines[0].bottles, 99);
  assert.equal(after.wines[0].privateBottles, 1);
  assert.equal(wineSales(after.wines).count, 0);
  assert.deepEqual(after.stats, s.stats);
  assert.equal(releaseFacts(after.wines[0]).profitCents, -400);
  assert.equal(releaseFacts(after.wines[0]).inventoryCents, 39600);
  assert.equal(releaseFacts(after.wines[0]).soldPercent, 0);
});
test('one kept collector lot can be auctioned annually at the actual quote', () => {
  let s = stockWine(95);
  const id = s.wines[0].id;
  s = act(s, { type: 'collectWine', id, bottles: 2 });
  const auction = { type: 'auction', id } as const;
  assert.throws(() => act(s, auction));
  s.week = 37;
  const price = bid(s, s.wines[0]);
  const after = deserialize(serialize(act(s, auction)));
  assert.equal(after.cash, s.cash + price);
  assert.equal(after.wines[0].privateBottles, 1);
  assert.equal(after.stats.sold, 1);
  assert.throws(() => act(after, auction));
});
test('a five-year vertical preserves all vintages and records a tasting', () => {
  let s = stockWine(89);
  const first = s.wines[0];
  first.privateBottles = 1;
  s.week = 60;
  for (let year = 2; year <= 5; year++) {
    const w = structuredClone(first);
    w.release = w.year = w.components[0].year = year;
    w.id = s.nextId++;
    w.privateBottles = 1;
    w.bottled = year * 12;
    s.wines.push(w);
  }
  s = act(s, { type: 'openFlight', ids: s.wines.map((w) => w.id) });
  assert.ok(s.wines.every((w) => w.opened === 1 && w.privateBottles === 0));
  assert.match(
    deserialize(serialize(s)).vintageJournal!.chapters.at(-1)!.moments[0].text,
    /Vertical tasting/,
  );
});
