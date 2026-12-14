import { z } from 'zod';
import { saleStock } from './bottleStorage';
import { upgradeActive } from './investments';
import type { GameState, Wine } from './game';
export const tiers = ['table', 'reserve'] as const;
export type Tier = (typeof tiers)[number];
export const plans = {
  table: {
    name: 'Table circle',
    quality: 65,
    fee: 300,
    start: 12,
    box: 2,
    price: 29,
  },
  reserve: {
    name: 'Reserve society',
    quality: 82,
    fee: 600,
    start: 6,
    box: 3,
    price: 60,
  },
};
const membership = z
  .object({
    members: z.number().int().min(1).max(100),
    shipped: z.boolean(),
    boxes: z.number().int().nonnegative().max(1e7),
    last: z.string().max(165),
    revenue: z.number().int().nonnegative().max(1e10),
  })
  .strict();
export const clubSchema = z
  .object({ table: membership.optional(), reserve: membership.optional() })
  .strict();
export const seasonEnds = (week: number) => week + ((3 - (week % 3)) % 3);
export function shipment(s: GameState, tier: Tier, w: Wine) {
  const c = s.club?.[tier],
    p = plans[tier];
  if (!c || c.shipped || w.quality < p.quality) return null;
  const count = c.members * p.box;
  if (saleStock(w) < count) return null;
  const exclusive = w.produced === count && !w.listed;
  const growth = Math.min(
    100 - c.members,
    2 +
      (exclusive ? 4 : 0) +
      (w.quality >= p.quality + 8 ? 2 : 0) +
      (upgradeActive(s, 'wineClub') ? 3 : 0),
  );
  return { exclusive, growth, count, total: count * p.price };
}
