import { z } from 'zod';
import type { Plot } from './game';
export const vineSchema = z
  .object({
    winters: z.number().int().min(0).max(10000),
    established: z.boolean(),
    picks: z.number().int().min(0).max(10000),
    kg: z.number().int().min(0).max(18000000),
    best: z.number().int().min(0).max(100),
    heritage: z.boolean(),
  })
  .strict()
  .refine((v) => !v.heritage || v.winters >= 12);
export const vineRecord = (established = true) => ({
  winters: 0,
  established,
  picks: 0,
  kg: 0,
  best: 0,
  heritage: false,
});
export function vineStage(p: Plot) {
  const v = p.vines ?? vineRecord();
  if (v.heritage) return { name: 'Heritage', yield: 0.7, quality: 4 };
  if (v.winters >= 12) return { name: 'Old vines', yield: 0.85, quality: 2 };
  if (!v.established && v.winters < 2)
    return { name: 'Young vines', yield: 0.8, quality: 0 };
  return { name: 'Mature vines', yield: 1, quality: 0 };
}
