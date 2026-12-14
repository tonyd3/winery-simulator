import { z } from 'zod';
import { people } from './staff';
import type { GameState } from './game';
import { keepsakeSchema } from './vintageJournal';

export const paths = ['vineyard', 'cellar', 'trade'] as const;
export type Path = (typeof paths)[number];
export const curriculum = {
  vineyard: {
    label: 'Vineyard',
    task: 'Pick 100 kg of grapes',
    gift: '+2 quality on new harvests',
    role: 'Vineyard manager',
    metric: 'harvested',
    goal: 100,
  },
  cellar: {
    label: 'Cellar',
    task: 'Bottle 60 bottles',
    gift: '+2 quality on new fermentations',
    role: 'Winemaker',
    metric: 'bottled',
    goal: 60,
  },
  trade: {
    label: 'Trade',
    task: 'Sell 24 bottles',
    gift: '+15% shop demand',
    role: 'Sommelier',
    metric: 'sold',
    goal: 24,
  },
} as const;
export const personName = z.string().trim().min(1).max(32);
const week = z.number().int().min(1).max(100000);
const count = z.number().int().min(0).max(1e12);
const record = z
  .object({
    harvested: count,
    bottled: count,
    sold: count,
    revenue: z.number().finite().min(0).max(1e12),
  })
  .strict();
const path = z.enum(paths);
const apprenticeship = z
  .object({
    name: personName,
    week,
    start: record,
    lessons: z
      .array(z.object({ path, week, mentor: personName }).strict())
      .max(3),
  })
  .strict()
  .refine(
    (a) =>
      new Set(a.lessons.map((l) => l.path)).size === a.lessons.length &&
      a.lessons.every(
        (l, i) =>
          l.week >= a.week &&
          (!i ||
            Math.ceil(l.week / 12) > Math.ceil(a.lessons[i - 1].week / 12)),
      ),
  );
const head = z
  .object({ name: personName, since: week, specialty: path.optional() })
  .strict();
const chapter = head
  .extend({
    until: week,
    results: record,
    note: z.string().max(200),
    bottle: keepsakeSchema.optional(),
    successor: apprenticeship,
  })
  .strict();
export const familySchema = z
  .object({
    head,
    start: record,
    heir: apprenticeship.optional(),
    history: z.array(chapter).max(3000),
  })
  .strict();
export function totals(s: GameState) {
  const { harvested, bottled, sold, revenue } = s.stats;
  return { harvested, bottled, sold, revenue };
}
export function validFamily(s: GameState) {
  const f = s.family;
  if (!f) return true;
  type Totals = z.infer<typeof record>;
  const exceeds = (r: Totals, max: Totals) =>
    Object.entries(r).some(([k, v]) => v > max[k as keyof Totals]);
  const invalidTraining = (
    a: z.infer<typeof apprenticeship>,
    owner: z.infer<typeof head>,
    endWeek: number,
    end: Totals,
  ) =>
    a.name.toLowerCase() === owner.name.toLowerCase() ||
    a.week < owner.since ||
    a.week > endWeek ||
    exceeds(a.start, end) ||
    a.lessons.some((l) => {
      const { metric, goal } = curriculum[l.path];
      return l.week > endWeek || end[metric] - a.start[metric] < goal;
    });
  if (
    f.head.since > s.week ||
    exceeds(f.start, s.stats) ||
    !!f.head.specialty !== !!f.history.length
  )
    return false;
  if (
    f.heir &&
    (exceeds(f.start, f.heir.start) ||
      invalidTraining(f.heir, f.head, s.week, s.stats))
  )
    return false;
  return f.history.every((c, i) => {
    const after = f.history[i + 1] ?? f.head;
    // The next nomination can be later than the transfer and is an upper bound.
    const end = f.history[i + 1]?.successor.start ?? f.start;
    return (
      c.since <= c.until &&
      c.until === after.since &&
      c.successor.name === after.name &&
      (c.until - 1) % 12 >= 9 &&
      !!c.specialty === i > 0 &&
      !exceeds(c.results, end) &&
      c.successor.lessons.length === 3 &&
      !invalidTraining(c.successor, c, c.until, end)
    );
  });
}
export function results(s: GameState) {
  const t = totals(s),
    start = s.family!.start;
  return {
    harvested: t.harvested - start.harvested,
    bottled: t.bottled - start.bottled,
    sold: t.sold - start.sold,
    revenue: t.revenue - start.revenue,
  };
}
export function lesson(s: GameState, k: Path) {
  const a = s.family?.heir;
  if (!a || !paths.includes(k)) throw new Error('Name a successor first.');
  const course = curriculum[k],
    done = a.lessons.find((l) => l.path === k);
  const achieved = s.stats[course.metric] - a.start[course.metric];
  const tutor = s.staff?.team.find(
    (e) => e.promoted && people[e.id].role === course.role,
  );
  const price = tutor ? 0 : 250;
  const issue = done
    ? 'Completed'
    : a.lessons.some((l) => Math.ceil(l.week / 12) === Math.ceil(s.week / 12))
      ? 'Next lesson in spring'
      : achieved < course.goal
        ? course.task + ' since nomination'
        : s.cash < price
          ? 'Insufficient funds'
          : '';
  return {
    done,
    issue,
    achieved,
    price,
    mentor: tutor ? people[tutor.id].name : s.family!.head.name,
  };
}
export const handoverReady = (s: GameState) =>
  s.family?.heir?.lessons.length === 3 && (s.week - 1) % 12 >= 9;
