import { fitsStyle } from './houseStyle';
import { z } from 'zod';
import type { GameState, Wine } from './game';
import { calendar, getVariety } from './game';
import { saleStock } from './bottleStorage';

export const buyers = [
  {
    name: 'Le Petit Jardin',
    kind: 'Neighbourhood bistro',
    exclusive:
      'Chef’s table · A single grape rated at least 75 for our anniversary menu.',
    brief: 'A house pour for our lunch tables. Any wine rated 65 or more.',
    bottles: 48,
    price: 26,
    week: 11,
  },
  {
    name: 'Hôtel Amarante',
    kind: 'Coastal hotel',
    exclusive:
      'Summer wedding · A steel-fermented white with fresh or bright acidity, no detectable oak and at least 75 points.',
    brief:
      'An all-white wine fermented and matured in steel. At least 70 points.',
    bottles: 72,
    price: 32,
    week: 9,
  },
  {
    name: 'Bell & Sons',
    kind: 'Wine merchant',
    exclusive:
      'Library selection · Full-bodied or firm reds with an oak aroma, rated at least 80.',
    brief:
      'A red with oak fermentation or wood maturation throughout. At least 75 points.',
    bottles: 96,
    price: 38,
    week: 12,
  },
  {
    name: 'The Lantern Society',
    kind: 'Collectors',
    exclusive:
      'Founders’ dinner · A 90-point or better blend from at least two vintage years.',
    brief: 'A blend of two or more grapes rated at least 90.',
    bottles: 24,
    price: 135,
    week: 12,
  },
];
export const clientSchema = z
  .object({
    buyer: z
      .number()
      .int()
      .min(0)
      .max(buyers.length - 1),
    year: z.number().int().min(1).max(10000),
    status: z.enum(['accepted', 'delivered', 'missed']),
    loyalty: z.number().int().min(0).max(5),
  })
  .strict();
export function offer(s: GameState, id: number) {
  const buyer = buyers[id];
  if (!buyer) throw new Error('Unknown buyer.');
  const record = s.clients?.find((c) => c.buyer === id);
  const { year, week } = calendar(s.week);
  const loyalty = record?.loyalty ?? 0;
  const status =
    record?.year === year
      ? record.status
      : week > buyer.week
        ? 'closed'
        : 'open';
  const tier = status === 'delivered' ? Math.max(0, loyalty - 1) : loyalty;
  const bottles = buyer.bottles + 12 * tier;
  return {
    ...buyer,
    brief: tier >= 3 ? buyer.exclusive : buyer.brief,
    year,
    loyalty,
    status,
    bottles,
    total: bottles * (buyer.price + tier * 2) + (tier >= 3 ? 250 : 0),
  };
}
export function suitsBuyer(s: GameState, w: Wine, id: number) {
  const parts = w.components;
  if ((id === 1 || id === 2) && parts.some((p) => p.method)) return false;
  if (offer(s, id).loyalty >= 3) {
    switch (id) {
      case 0:
        return (
          w.quality >= 75 && new Set(parts.map((p) => p.variety)).size === 1
        );
      case 1:
        return (
          w.quality >= 75 &&
          parts.every((p) => p.fermentation === 'steel') &&
          fitsStyle(s, w, 'crisp')
        );
      case 2:
        return w.quality >= 80 && fitsStyle(s, w, 'bold');
      case 3:
        return w.quality >= 90 && new Set(parts.map((p) => p.year)).size >= 2;
    }
  }
  switch (id) {
    case 0:
      return w.quality >= 65;
    case 1:
      return (
        w.quality >= 70 &&
        parts.every(
          (p) =>
            getVariety(s, p.variety).wineType === 'White' &&
            p.fermentation === 'steel' &&
            (!p.maturation?.weeks || p.maturation.vessel === 'steel'),
        )
      );
    case 2:
      return (
        w.quality >= 75 &&
        parts.every(
          (p) =>
            getVariety(s, p.variety).wineType === 'Red' &&
            (p.fermentation === 'oak' ||
              (p.maturation?.weeks && p.maturation.vessel !== 'steel')),
        )
      );
    case 3:
      return w.quality >= 90 && new Set(parts.map((p) => p.variety)).size >= 2;
    default:
      return false;
  }
}
export function handleOrder(s: GameState, id: number, wine?: Wine) {
  const deal = offer(s, id);
  const clients = (s.clients ??= []);
  if (!wine) {
    if (deal.status !== 'open')
      throw new Error('This offer is no longer available.');
    s.clients = clients.filter((c) => c.buyer !== id);
    s.clients.push({
      buyer: id,
      year: deal.year,
      status: 'accepted',
      loyalty: deal.loyalty,
    });
  } else {
    const client = clients.find((c) => c.buyer === id);
    if (
      !client ||
      deal.status !== 'accepted' ||
      !suitsBuyer(s, wine, id) ||
      saleStock(wine) < deal.bottles
    )
      throw new Error(
        'Choose an eligible release with enough selling stock for this order.',
      );
    client.status = 'delivered';
    client.loyalty = Math.min(5, client.loyalty + 1);
  }
  return deal;
}
