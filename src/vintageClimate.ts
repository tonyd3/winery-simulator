import { z } from 'zod';
import type { Wine } from './game';

export const seasonSchema = z.enum([
  'classic',
  'cool',
  'hot',
  'storm',
  'legendary',
]);
export const profiles = {
  classic: {
    name: 'Classic season',
    detail: 'Steady conditions. Vine health and ripeness will shape the wine.',
  },
  cool: {
    name: 'Cool summer',
    detail:
      'Brighter acidity. White grapes ripen one point faster per summer week.',
  },
  hot: {
    name: 'Sun-baked summer',
    detail:
      'Fuller body and softer acidity. Red grapes ripen one point faster per summer week.',
  },
  storm: {
    name: 'Autumn squall',
    detail:
      'A storm in week 8 takes 20% of the fruit still on the vine. Pick by week 7 to protect your yield.',
  },
  legendary: {
    name: 'Legendary vintage',
    detail:
      'Collectors pay up to 25% more in the shop for these grapes after three years.',
  },
};
export function collectorPremium(w: Pick<Wine, 'components'>, year: number) {
  const ml = w.components.reduce((n, p) => n + p.ml, 0);
  const aged = w.components.reduce(
    (n, p) =>
      n + (p.harvest?.season === 'legendary' && year - p.year >= 3 ? p.ml : 0),
    0,
  );
  return ml ? (aged / ml) * 0.25 : 0;
}
