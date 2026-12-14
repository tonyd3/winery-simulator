import { estateIdForPlot } from './estates';
import { z } from 'zod';
import type { GameState } from './game';

export const facilities = ['working', 'equipment', 'mortgage'] as const;
export type Facility = (typeof facilities)[number];
export const offers = {
  working: {
    name: 'Harvest loan',
    amount: 6000,
    weeks: 24,
    interest: 25,
    detail: 'Cash for picking, wages or unexpected costs.',
  },
  equipment: {
    name: 'Equipment finance',
    amount: 1200,
    weeks: 12,
    interest: 8,
    detail:
      'Installs one 150 L tank in an empty bay. Funds go directly to the supplier.',
  },
  mortgage: {
    name: 'Estate mortgage',
    amount: 24000,
    weeks: 48,
    interest: 65,
    detail:
      'Borrow against the home estate once you own at least four plots there.',
  },
};
export const bankSchema = z
  .object({
    loan: z
      .object({ kind: z.enum(facilities), left: z.number().int().positive() })
      .strict()
      .refine((l) => l.left <= offers[l.kind].weeks)
      .nullable(),
    partner: z.boolean(),
    distributions: z.number().int().nonnegative().max(1e12),
  })
  .strict();
export function terms(kind: Facility) {
  const o = offers[kind];
  const principal = o.amount / o.weeks;
  return { ...o, principal, payment: principal + o.interest };
}
export function weeklyPayment(s: GameState) {
  return s.bank?.loan ? terms(s.bank.loan.kind).payment : 0;
}
export function creditIssue(s: GameState, kind: Facility) {
  if (s.bank?.loan) return 'Settle the existing loan first.';
  if (kind === 'equipment' && s.cellar.tanks.length >= s.cellar.bays)
    return 'Add a cellar bay first.';
  if (
    kind === 'mortgage' &&
    s.plots.filter((p) => p.owned && estateIdForPlot(p.id) === 1).length < 4
  )
    return 'Requires four home plots.';
  return null;
}
export const partnerTerms = { capital: 12000, buyout: 18000, percent: 10 };
