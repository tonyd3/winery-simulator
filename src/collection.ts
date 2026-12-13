import { privateStock } from './bottleStorage';
import { calendar, fairPrice } from './game';
import type { GameState, Wine } from './game';
import { podium } from './competition';
import { wineAward } from './promotion';

export const decorated = (s: GameState, w: Wine) =>
  !!wineAward(w) || !!s.cups?.some((e) => e.id === w.id && podium(e) > 0);
export function bid(s: GameState, w: Wine) {
  const year = calendar(s.week).year;
  const age = year - w.year;
  if (!privateStock(w) || age < 3 || s.auctionYear === year) return 0;
  const legendary = w.components.every(
    (p) => p.harvest?.season === 'legendary',
  );
  if (!legendary && !decorated(s, w) && w.quality < 90) return 0;
  return Math.round(
    fairPrice(w, s.reputation, false) *
      (2 + Math.min(20, age) / 10 + (legendary ? 1 : 0)),
  );
}
export function flightIssue(wines: Wine[]) {
  if (!wines.length || wines.length > 5 || wines.some((w) => !privateStock(w)))
    return 'Choose one to five kept releases.';
  if (wines.length === 1) return null;
  if (wines.some((w) => w.lineId !== wines[0].lineId))
    return 'Choose vintages from a single wine line.';
  if (
    wines.some((w) => w.components.some((p) => p.year !== w.year)) ||
    new Set(wines.map((w) => w.year)).size !== wines.length
  )
    return 'Choose one single-vintage release per year.';
  return null;
}
