import { z } from 'zod';
import type { GameState } from './game';
import { REGION_IDS } from './catalog';
const effects = z.enum(['press', 'field', 'scholars']);
export const rewards = {
  press: 'Shop demand +30%',
  field: 'New harvests +3 quality',
  scholars: 'Research +10 knowledge each week',
};
export type Choice = {
  name: string;
  cost?: number;
  prestige?: number;
  knowledge?: number;
  effect?: keyof typeof rewards;
  order?: number;
  price?: number;
};
type Letter = { title: string; from: string; body: string; options: Choice[] };
// Alternate harvest invitations and spring field visits, apart from the market and judging streams.
export const letters: Letter[] = [
  {
    title: 'A wedding under the vines',
    from: 'The village hotel',
    body: 'A singer is getting married on Saturday. The couple would like your wine on every table, or the vineyard for their photographs.',
    options: [
      { name: 'Supply the wedding', order: 36, price: 38 },
      { name: 'Open the grounds', cost: 240, prestige: 3 },
    ],
  },
  {
    title: 'The dry spring',
    from: 'Water cooperative',
    body: 'The reservoir is low. Neighbours are pooling their resources for a shared irrigation trial.',
    options: [
      { name: 'Fund drip lines', cost: 540, effect: 'field' },
      { name: 'Share field notes', cost: 90, knowledge: 28 },
    ],
  },
  {
    title: 'The last night of harvest',
    from: 'Market square',
    body: 'A table has opened at the harvest festival. Pour a flight in the square or sponsor the evening concert.',
    options: [
      { name: 'Pour a tasting', order: 18, price: 0, effect: 'press' },
      { name: 'Sponsor the band', cost: 360, prestige: 4 },
    ],
  },
  {
    title: 'A season abroad',
    from: 'Visiting cellar master',
    body: 'A winemaker from another valley is passing through. Where should the two of you spend the week?',
    options: [
      { name: 'Walk the rows', cost: 390, effect: 'field' },
      { name: 'Compare techniques', cost: 300, effect: 'scholars' },
    ],
  },
  {
    title: 'The night train',
    from: 'Dining car steward',
    body: 'The express needs one house label for its winter route. The steward offers a large order or a smaller featured pour.',
    options: [
      { name: 'Fill the dining car', order: 60, price: 32 },
      { name: 'Take the feature', order: 12, price: 22, prestige: 3 },
    ],
  },
  {
    title: 'An old field journal',
    from: 'County archive',
    body: 'A notebook of forgotten regional practices has surfaced. The archive needs a partner to restore it.',
    options: [
      { name: 'Publish the notes', cost: 290, prestige: 3 },
      { name: 'Study the notebook', cost: 430, knowledge: 65 },
    ],
  },
  {
    title: 'The winter edition',
    from: 'Wine correspondent',
    body: 'A writer wants to cover the vintage. Host a tasting at the estate or send a case for a blind panel.',
    options: [
      { name: 'Host the writer', cost: 410, effect: 'press' },
      { name: 'Send a case', order: 12, price: 0, prestige: 4 },
    ],
  },
  {
    title: 'A class among the vines',
    from: 'Regional wine school',
    body: 'The graduating class wants to work on a real estate. Offer the students field hours or a cellar residency.',
    options: [
      { name: 'Lead the class', cost: 310, knowledge: 45 },
      { name: 'Fund the residency', cost: 390, effect: 'scholars' },
    ],
  },
];
export const invitationSchema = z
  .object({
    index: z
      .number()
      .int()
      .min(0)
      .max(letters.length - 1),
    expires: z.number().int().positive().max(100002),
  })
  .strict();
export const benefitSchema = z
  .object({ effect: effects, through: z.number().int().positive().max(100005) })
  .strict();
export function incoming(s: GameState) {
  if (s.week < 9 || s.week % 6 !== 3) return;
  const offset = REGION_IDS.indexOf(s.region) * 2;
  return {
    index: (Math.floor((s.week - 9) / 6) + offset) % letters.length,
    expires: s.week + 2,
  };
}
export function hasBenefit(s: GameState, e: keyof typeof rewards) {
  return s.benefit?.effect === e && s.benefit.through >= s.week;
}
