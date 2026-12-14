import { methods } from './wineMethods';
import { z } from 'zod';
import { getVariety } from './catalog';
import type { GameState, Wine } from './game';
import { readWine } from './wineSensory';
export const styles = {
  elegant: [
    'Elegant reds',
    'All red, light or medium body, with less than firm tannins.',
  ],
  bold: [
    'Barrel reds',
    'All red, with full body or firm tannins and a perceptible oak aroma.',
  ],
  crisp: [
    'Crisp whites',
    'All white, fresh or bright acidity, without a perceptible oak aroma.',
  ],
  experiment: [
    'Experimental blends',
    'At least three distinct varieties or a blend with an estate hybrid.',
  ],
  rose: ['Rosé house', 'Rosé made with the gentle press.'],
  sparkling: [
    'Sparkling house',
    'Sparkling wines finished in the pressure cellar.',
  ],
  dessert: ['Dessert house', 'Sweet wines concentrated in the drying loft.'],
  table: ['Everyday bottles', 'At least 65 points, priced at $25 or less.'],
};
const styleId = z.enum([
  'elegant',
  'bold',
  'crisp',
  'experiment',
  'table',
  ...methods,
]);
export type Style = z.infer<typeof styleId>;
export const signatureSchema = z
  .object({
    style: styleId,
    since: z.number().int().positive().max(100000),
    followers: z.number().int().min(0).max(1000),
  })
  .strict();
export function fitsStyle(s: GameState, w: Wine, style: Style) {
  if (style === 'table') return w.price <= 25 && w.quality >= 65;
  if (style === 'experiment') {
    const grapes = new Set(w.components.map((p) => p.variety));
    return (
      grapes.size >= 3 ||
      (grapes.size >= 2 && s.hybrids.some((h) => grapes.has(h.id)))
    );
  }
  if (style === 'rose' || style === 'sparkling' || style === 'dessert')
    return w.components.every((p) => p.method === style);
  if (
    !w.components.every(
      (p) =>
        !p.method &&
        getVariety(s, p.variety).wineType ===
          (style === 'crisp' ? 'White' : 'Red'),
    )
  )
    return false;
  const { body, tannin, acidity, oakAroma } = readWine(w.components, s);
  if (style === 'crisp') return acidity >= 2.8 && oakAroma < 0.15;
  const powerful = body >= 3.75 || tannin >= 3.8;
  return style === 'elegant' ? !powerful : powerful && oakAroma >= 0.15;
}
export const styleBoost = (followers: number) =>
  10 + Math.floor(followers / 25);
export function styleDemand(s: GameState, w: Wine) {
  return s.signature && fitsStyle(s, w, s.signature.style)
    ? 1 + styleBoost(s.signature.followers) / 100
    : 1;
}
