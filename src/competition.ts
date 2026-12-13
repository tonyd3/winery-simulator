import { z } from 'zod';
import type { GameState, Wine } from './game';
import { calendar, getEstate, getVariety } from './game';
import { saleStock } from './bottleStorage';
import { REGION_IDS, REGIONS } from './catalog';
import { labelDesignSchema, vintage } from './winemaking';
export const entryFee = 220;
export const classes = [
  'Best in region',
  'Best varietal',
  'Best blend',
  'Best value',
  'Wine of the year',
] as const;
const category = z.enum(classes);
export type Class = z.infer<typeof category>;
export const rivals = [
  ['Maison Arlette', 'Clos des Pins', 'Best in region'],
  ['Clos du Renard', 'Les Hirondelles', 'Wine of the year'],
  ['Wildwood Ranch', 'Ridgetop', 'Best varietal'],
  ['Weingut Kiefer', 'Abendlicht', 'Best value'],
  ['Tenuta Oro', 'Due Colli', 'Best blend'],
  ['Bodega Olmo', 'Roble Viejo', 'Best in region'],
  ['Finca del Río', 'Cumbre', 'Best varietal'],
  ['Wren Hill', 'Southern Cross', 'Best blend'],
] as const;
const place = z
  .object({
    estate: z.string().min(1).max(32),
    name: z.string().min(1).max(40),
    points: z.number().int().min(0).max(100),
    home: z.boolean(),
  })
  .strict();
export const entrySchema = z
  .object({
    year: z.number().int().min(1).max(10000),
    category,
    region: z.enum(REGION_IDS),
    id: z.number().int().positive(),
    release: z.number().int().positive(),
    design: labelDesignSchema,
    vintage: z.string().max(100),
    white: z.boolean(),
    founded: z.number().int().positive(),
    wine: place,
    standings: z
      .array(place)
      .length(rivals.length + 1)
      .optional(),
  })
  .strict();
export type Entry = z.infer<typeof entrySchema>;
export function qualifies(w: Wine, c: Class) {
  if (!saleStock(w)) return false;
  const grapes = new Set(w.components.map((p) => p.variety)).size;
  if (c === 'Best value')
    return (
      !!w.accounts?.sold && w.accounts.revenueCents <= 2500 * w.accounts.sold
    );
  if (c === 'Best in region')
    return new Set(w.components.map((p) => p.estateId ?? 1)).size === 1;
  if (c === 'Best varietal') return grapes === 1;
  if (c === 'Best blend') return grapes > 1;
  return c === 'Wine of the year';
}
export function register(s: GameState, w: Wine, c: Class): Entry {
  const { year, week } = calendar(s.week);
  if (week === 12 || s.cups?.some((e) => e.year === year))
    throw new Error('Entries reopen next spring.');
  if (!qualifies(w, c))
    throw new Error('Select an eligible wine with selling stock.');
  return {
    year,
    category: c,
    region: getEstate(s, w.components[0].estateId ?? 1).region,
    id: w.id,
    release: w.release,
    design: w.design,
    vintage:
      vintage(w.components).length <= 100
        ? vintage(w.components)
        : 'Multi-vintage · through Year ' + w.year,
    white: getVariety(s, w.variety).wineType === 'White',
    founded: w.founded,
    wine: {
      name: w.label,
      estate: w.estate,
      points: Math.round(w.quality),
      home: true,
    },
  };
}
// A separate annual draw keeps judging stable through renames, reloads and unrelated actions.
export function standings(e: Entry) {
  const index = classes.indexOf(e.category);
  function draw(i: number) {
    let x = Math.imul(e.year + 1123 * (i + 1) + 97 * index, 0x45d9f3b);
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }
  const field = rivals.map(([estate, name, specialty], i) => ({
    estate,
    name,
    home: false,
    points: Math.min(
      100,
      [72, 74, 76, 61, 83][index] +
        Math.floor(draw(i) * 14) +
        (e.category === specialty ? 3 : 0),
    ),
  }));
  const points = Math.max(
    0,
    Math.min(100, e.wine.points + Math.floor(draw(rivals.length) * 9) - 4),
  );
  return [{ ...e.wine, points }, ...field].sort((a, b) => b.points - a.points);
}
export function cupName(e: Entry) {
  return e.category === 'Best in region'
    ? REGIONS[e.region].name + ' regional challenge'
    : e.category;
}
export function podium(e: Entry) {
  const place = e.standings?.findIndex((p) => p.home) ?? -1;
  return place < 0 ? 0 : ([15, 7, 3][place] ?? 0);
}
