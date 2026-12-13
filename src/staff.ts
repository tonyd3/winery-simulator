import { z } from 'zod';
import type { GameState } from './game';
import { REGION_IDS, REGIONS } from './catalog';

export const roles = [
  'Winemaker',
  'Vineyard manager',
  'Sommelier',
  'Estate director',
] as const;
export type Role = (typeof roles)[number];
const names = [
  [
    'Ariane Marcel Anaïs Luc Clémence Baptiste Émile Lise',
    'Roux Delmas Lebrun Morel',
  ],
  [
    'Manon Claude Léonie Henri Pascal Amélie Noé Lucie',
    'Joly Perrin Mercier Faure',
  ],
  ['Jay Priya Will Celia Samuel Elena Maya Chris', 'Brooks Reyes Chen Lawson'],
  ['Karl Klara Elsa Hans Theo Anja Lotte Max', 'Klein Hoffmann Weiss Sommer'],
  [
    'Giulia Carlo Sofia Paolo Luca Alba Matteo Rosa',
    'Moretti Landi Bellini Bassi',
  ],
  ['Carmen Hugo Teresa Mateo Andrés Pilar Tomás Alba', 'Cruz Romero Gil Soto'],
  [
    'Malena Ignacio Sol Pablo Catalina Diego Inés Julián',
    'Funes Vega Salas Luna',
  ],
  ['Ivy Angus Matilda Alice Jasper Nell Ben Grace', 'Fraser Ward Lang Singh'],
];
// Stable IDs are stored in saves. Shuffle the hiring order, never the identities.
export const people = names.flatMap(([first, last], region) =>
  first.split(' ').flatMap((given, i) =>
    last.split(' ').map((family, j) => {
      const id = region * 32 + i * 4 + j;
      const role = roles[(i + j + region) % 4];
      const color = (Math.floor(i / 2) + j + region) % 2 ? 'White' : 'Red';
      const years = 1 + ((id * 37 + region * 11) % 19);
      const level = 1 + Math.floor(years / 7);
      const salary = [120, 80, 90, 155][roles.indexOf(role)] + years * 5;
      return {
        id,
        name: given + ' ' + family,
        role,
        color,
        years,
        level,
        salary,
        fee: salary * 3,
        origin: REGIONS[REGION_IDS[region]].name,
      };
    }),
  ),
);
export const instructions = z
  .object({
    tend: z.union([z.literal(0), z.literal(80), z.literal(95), z.literal(100)]),
    pick: z.union([z.literal(0), z.literal(80), z.literal(95), z.literal(100)]),
  })
  .strict();
const employeeSchema = instructions.extend({
  id: z
    .number()
    .int()
    .min(0)
    .max(people.length - 1),
  estate: z.number().int().min(1).max(8),
  joined: z.number().int().min(1).max(100000),
});
export type Employee = z.infer<typeof employeeSchema>;
export const staffSchema = z
  .object({
    seed: z.number().int().min(0).max(0xffffffff),
    search: z.number().int().min(0).max(1e9),
    team: z.array(employeeSchema).max(10),
  })
  .strict();
export function fieldRole(role: Role) {
  return role === 'Vineyard manager' || role === 'Estate director';
}
export function validStaff(
  staff: z.infer<typeof staffSchema>,
  week: number,
  estates: number,
) {
  const keys = new Set<string>();
  for (const e of staff.team) {
    const role = people[e.id]?.role;
    if (
      !role ||
      e.joined > week ||
      e.estate > estates ||
      (role === 'Estate director' ? e.estate === 1 : e.estate !== 1) ||
      (!fieldRole(role) && (e.tend || e.pick))
    )
      return false;
    keys.add(role + e.estate);
  }
  return (
    keys.size === staff.team.length &&
    new Set(staff.team.map((e) => e.id)).size === staff.team.length
  );
}
export function candidates(s: GameState, role: Role) {
  if (!s.staff) return [];
  let key = s.staff.seed;
  const pool = people.filter((p) => p.role === role);
  for (let i = pool.length - 1; i > 0; i--) {
    key = (Math.imul(key, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((key / 4294967296) * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const start =
    ((Math.floor((s.week - 1) / 3) + s.staff.search) * 4) % pool.length;
  return pool
    .slice(start, start + 4)
    .filter((p) => !s.staff!.team.some((e) => e.id === p.id));
}
export function level(e: Employee, week: number) {
  return Math.min(4, people[e.id].level + Math.floor((week - e.joined) / 12));
}
export const payroll = (s: GameState) =>
  s.staff?.team.reduce((sum, e) => sum + people[e.id].salary, 0) ?? 0;
export function specialty(s: GameState, role: Role, color: string, estate = 1) {
  const member = s.staff?.team.find(
    (e) =>
      e.estate === estate &&
      people[e.id].role === role &&
      people[e.id].color === color,
  );
  return member ? level(member, s.week) : 0;
}
