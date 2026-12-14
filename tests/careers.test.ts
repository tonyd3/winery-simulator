import { test } from 'node:test';
import assert from 'node:assert/strict';
import { act, serialize, deserialize, newGame, upkeep } from '../src/game.ts';
import { candidates, personality, retireAt, level } from '../src/staff.ts';

function hire() {
  let s = act(newGame(), { type: 'openHiring', seed: 74 });
  const p = candidates(s, 'Winemaker')[0];
  s = act(s, { type: 'hire', estate: 1, id: p.id });
  return { p, s };
}
test('a rival offer has a deadline and player-controlled payroll terms', () => {
  let { p, s } = hire();
  const t = personality(p.id);
  s.week += t.visit - 1;
  s = act(s, { type: 'advance' });
  assert.equal(s.staff?.team[0].offerUntil, s.week + 2);
  const kept = act(deserialize(serialize(s)), {
    type: 'retain',
    id: p.id,
    deal: 'raise',
  });
  assert.equal(upkeep(kept), upkeep(s) + t.raise);
  assert.throws(() => act(kept, { type: 'retain', id: p.id, deal: 'bonus' }));
  const paid = act(s, { type: 'retain', id: p.id, deal: 'bonus' });
  assert.equal(paid.cash, s.cash - t.raise * 18);
  for (let i = 0; i < 3; i++) s = act(s, { type: 'advance' });
  assert.equal(s.staff!.team.length, 0);
});
test('promotion unlocks mentoring and retirement preserves service history', () => {
  let { p, s } = hire();
  const promote = { type: 'promote', id: p.id } as const;
  assert.throws(() => act(s, promote));
  s.stats.best = 90;
  s.reputation = 45;
  s.week += 12;
  assert.equal(personality(p.id).name, 'Perfectionist');
  s = act(s, promote);
  const novice = candidates(s, 'Sommelier').sort(
    (a, b) => a.level - b.level,
  )[0];
  s = act(s, { type: 'hire', id: novice.id, estate: 1 });
  const lesson = { type: 'mentor', id: p.id, student: novice.id } as const;
  s = act(s, lesson);
  assert.equal(level(s.staff!.team[1], s.week), novice.level + 1);
  assert.throws(() => act(s, lesson));
  s.week = retireAt(s.staff!.team[0]) - 1;
  s = act(s, { type: 'advance' });
  s = deserialize(serialize(s));
  assert.equal(s.staff?.retired?.[0].id, p.id);
  assert.ok(!candidates(s, 'Winemaker').some((v) => v.id === p.id));
});
