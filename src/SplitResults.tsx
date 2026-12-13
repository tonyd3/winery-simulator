import type { Wine, GameState } from './game';
import { getVariety } from './game';
import { releaseFacts } from './finance';
import { recordedMoney } from './ReleaseFacts';
import { releaseTasting } from './wineSensory';
import { parcelLabel } from './parcelProvenance';

export function SplitResults({ state }: { state: GameState }) {
  const trials = new Map<number, Wine[]>();
  for (const w of state.wines) {
    const lot = w.components[0].splitLot;
    if (!lot || w.components.some((p) => p.splitLot !== lot)) continue;
    const group = trials.get(lot) ?? [];
    group.push(w);
    trials.set(lot, group);
  }
  if (!trials.size) return null;
  return (
    <details className="ledger-detail">
      <summary>Compare split harvests · {trials.size}</summary>
      <p>
        Separate releases of the same fruit. Direct cost per bottle excludes
        estate overhead. Sales reflect listing time, stock and pricing.
      </p>
      {[...trials].reverse().map(([lot, wines]) => {
        const p = wines[0].components[0];
        return (
          <section key={lot}>
            <h3>
              {getVariety(state, p.variety).name} · Year {p.year} ·{' '}
              {parcelLabel(p.parcel)} · Lot {lot}
            </h3>
            {wines.length === 1 && (
              <p>Bottle another portion separately to compare.</p>
            )}
            {wines.map((w) => {
              const tasting = releaseTasting(w, state);
              const facts = releaseFacts(w);
              return (
                <article key={w.id} className="ledger-entry">
                  <div>
                    <strong>
                      {w.label} · #{w.release} · {w.quality} points
                    </strong>
                    <p>
                      {[
                        ...(tasting.fermentation ?? []),
                        ...(tasting.techniques ?? []),
                        ...tasting.aging,
                      ].join(' ')}
                    </p>
                    <p>
                      {tasting.aromas.join(' · ')}. {tasting.palate}
                    </p>
                  </div>
                  <div>
                    <strong>
                      {recordedMoney(
                        w.produced && w.accounts?.costCents != null
                          ? w.accounts.costCents / w.produced
                          : null,
                      )}{' '}
                      / bottle
                    </strong>
                    <p>
                      {w.accounts?.sold ?? 0} sold of {w.produced} ·{' '}
                      {recordedMoney(facts.profitCents)} profit
                    </p>
                  </div>
                </article>
              );
            })}
          </section>
        );
      })}
    </details>
  );
}
