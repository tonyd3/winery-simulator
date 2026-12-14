import { useState } from 'react';
import { Landmark } from 'lucide-react';
import { facilities, creditIssue, partnerTerms, terms } from './banking';
import { money, upkeep, type GameState } from './game';
import type { Dispatch } from './Panels';

export function Bank({
  state: s,
  dispatch,
}: {
  state: GameState;
  dispatch: Dispatch;
}) {
  const [pending, setPending] = useState('');
  const loan = s.bank?.loan;
  function confirm(
    id: string,
    label: string,
    run: () => boolean,
    blocked?: string | null,
  ) {
    return (
      <>
        {blocked ? (
          <p>{blocked}</p>
        ) : pending === id ? (
          <>
            <button
              className="button primary"
              onClick={() => {
                if (run()) setPending('');
              }}
            >
              Confirm {label.toLowerCase()}
            </button>{' '}
            <button className="button secondary" onClick={() => setPending('')}>
              Cancel
            </button>
          </>
        ) : (
          <button className="button secondary" onClick={() => setPending(id)}>
            {label}
          </button>
        )}
      </>
    );
  }
  const partner = s.bank?.partner;
  return (
    <section className="operations-page">
      <div className="section-intro">
        <div>
          <h2>Estate bank</h2>
          <p>
            {money(s.cash)} available · {money(upkeep(s))} due next week,
            including loan payments. Unpaid bills close the estate.
          </p>
        </div>
        <Landmark aria-hidden="true" size={36} strokeWidth={1.25} />
      </div>
      <p className="quality-record">
        One loan at a time. Interest is fixed. Pay the balance early to save all
        remaining interest.
      </p>
      {facilities
        .filter((k) => !loan || loan.kind === k)
        .map((k) => {
          const t = terms(k),
            left = loan?.left ?? t.weeks,
            cost = t.principal * left;
          return (
            <article key={k} className="ledger-entry">
              <div>
                <span className="eyebrow">
                  {loan ? 'On the books' : 'Credit'} · {left} weeks{' '}
                  {loan ? 'left' : ''}
                </span>
                <h3>{t.name}</h3>
                <p>
                  {loan ? money(cost) + ' principal outstanding.' : t.detail}
                </p>
                <p>
                  {money(t.principal)} principal + {money(t.interest)} interest
                  per week · {money(t.payment * left)} total{' '}
                  {loan ? 'remaining' : 'repayments'}.
                </p>
                {!loan && (
                  <p>
                    Weekly bill after signing · {money(upkeep(s) + t.payment)}
                  </p>
                )}
              </div>
              <div>
                <strong>
                  {loan ? money(t.payment) + ' / week' : money(t.amount)}
                </strong>
                <br />
                {loan
                  ? confirm(
                      k,
                      'Repay ' + money(cost),
                      () => dispatch({ type: 'settleLoan' }),
                      s.cash < cost
                        ? 'Insufficient cash for early repayment.'
                        : null,
                    )
                  : confirm(
                      k,
                      k === 'equipment'
                        ? 'Finance tank'
                        : 'Borrow ' + money(t.amount),
                      () => dispatch({ type: 'finance', kind: k }),
                      creditIssue(s, k),
                    )}
              </div>
            </article>
          );
        })}
      <article className="ledger-entry">
        <div>
          <span className="eyebrow">Equity</span>
          <h3>Silent partner</h3>
          <p>
            {money(partnerTerms.capital)} in exchange for {partnerTerms.percent}
            % of weekly shop sales until a {money(partnerTerms.buyout)} buyout.
            Contracts and direct sales stay with the house.
          </p>
          <p>Lifetime distributions · {money(s.bank?.distributions ?? 0)}</p>
        </div>
        <div>
          {partner
            ? confirm(
                'leave',
                'Buy out partner',
                () => dispatch({ type: 'partner', join: false }),
                s.cash < partnerTerms.buyout
                  ? 'Buyout needs ' + money(partnerTerms.buyout)
                  : null,
              )
            : confirm('join', 'Accept investment', () =>
                dispatch({ type: 'partner', join: true }),
              )}
        </div>
      </article>
    </section>
  );
}
