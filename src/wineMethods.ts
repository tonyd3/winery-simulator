import { z } from 'zod';
export const methods = ['rose', 'sparkling', 'dessert'] as const;
export type Method = (typeof methods)[number];
export const methodSchema = z.enum(methods);
export const routes = {
  rose: {
    name: 'Rosé',
    equipment: 'Gentle press',
    buy: 1400,
    rent: 90,
    weeks: 1,
    stage: 'Cold settling',
    aroma: 'Wild strawberry',
    palate: 'Delicate pink fruit and a clean, dry finish.',
    glass: '#c3796c',
    premium: 4,
    detail:
      'Red grapes only. A gentle press and one week of settling keep the wine light. Summer favorite.',
  },
  sparkling: {
    name: 'Sparkling',
    equipment: 'Pressure cellar',
    buy: 4200,
    rent: 310,
    weeks: 4,
    stage: 'Second fermentation',
    aroma: 'Brioche',
    palate: 'Fine bubbles with a bright, persistent bead.',
    glass: '#466554',
    premium: 12,
    detail:
      'Two weeks of secondary fermentation and two more on lees. Demand peaks at year’s end.',
  },
  dessert: {
    name: 'Dessert',
    equipment: 'Drying loft',
    buy: 2700,
    rent: 175,
    weeks: 3,
    stage: 'Sweet wine maturation',
    aroma: 'Candied apricot',
    palate: 'Silky sweetness and a lingering honeyed finish.',
    glass: '#af803c',
    premium: 19,
    detail:
      'Pick at 95% ripeness or later. Concentration and three extra weeks of maturation give 25% less wine. A winter specialty.',
  },
};
export function methodIssue(
  method: Method | undefined,
  color: string,
  ripeness: number | undefined,
  skin: boolean,
) {
  if (method === 'rose' && color !== 'Red') return 'Use red grapes for rosé.';
  if (method === 'rose' && skin)
    return 'Clear Skin contact to use the gentle press.';
  if (method === 'dessert' && (ripeness ?? 0) < 95)
    return 'Dessert wine needs a harvest recorded at 95% ripeness or higher.';
  return null;
}
export const finalMl = (liters: number, method?: Method) =>
  liters * (method === 'dessert' ? 750 : 1000);
export const methodName = (method?: Method) =>
  method ? routes[method].name : '';
