import { z } from 'zod';
export const parts = {
  roof: [
    'Winery roof',
    'Regional',
    'Juniper tile',
    'Claret tile',
    'Burnished copper',
  ],
  garden: ['Gardens', 'Meadow', 'Lavender rows', 'Rose parterre'],
  court: ['Courtyard', 'Open lawn', 'Stone fountain', 'Orangery'],
  gate: ['Entrance', 'House green', 'Stone pillars', 'Wrought iron'],
  annex: ['Cellar exterior', 'Original', 'Barrel house'],
} as const;
export const decorSchema = z
  .object({
    roof: z.number().int().min(0).max(3),
    garden: z.number().int().min(0).max(2),
    court: z.number().int().min(0).max(2),
    gate: z.number().int().min(0).max(2),
    annex: z.number().int().min(0).max(1),
  })
  .strict();
export type Decor = z.infer<typeof decorSchema>;
export const original: Decor = {
  roof: 0,
  garden: 0,
  court: 0,
  gate: 0,
  annex: 0,
};
export const categories = Object.keys(parts) as (keyof Decor)[];
export const roofInks = [undefined, '#35665b', '#883e4d', '#c67a3a'];
export const prices = {
  roof: 350,
  garden: 220,
  court: 600,
  gate: 180,
  annex: 850,
};
export const renovation = (before: Decor, after: Decor) =>
  categories.reduce(
    (n, k) => n + (after[k] && after[k] !== before[k] ? prices[k] : 0),
    0,
  );
