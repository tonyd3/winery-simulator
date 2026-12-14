import { useState } from 'react';
import { MailOpen } from 'lucide-react';
import { letters, rewards } from './invitations';
import { saleStock } from './bottleStorage';
import { money, type GameState } from './game';
import type { Dispatch } from './Panels';
export function Invitation({
  state: s,
  dispatch,
}: {
  state: GameState;
  dispatch: Dispatch;
}) {
  const [choice, setChoice] = useState<number>();
  const invite = s.invitation;
  const benefit = s.benefit;
  if (!invite && !benefit) return null;
  const letter = invite && letters[invite.index];
  const available = s.wines.filter((w) => saleStock(w) > 0);
  const wine =
    available.find((w) => w.id === choice) ??
    available.sort((a, b) => saleStock(b) - saleStock(a))[0];
  return (
    <aside className="correspondence" aria-label="Estate correspondence">
      {invite && letter && (
        <details key={invite.expires}>
          <summary>
            <MailOpen size={19} aria-hidden="true" />
            <span>{letter.title}</span>
            <strong>
              {invite.expires === s.week
                ? 'Last call'
                : invite.expires - s.week + 1 + ' weeks to reply'}
            </strong>
          </summary>
          <div className="letter-body">
            <span className="eyebrow">{letter.from}</span>
            <p>{letter.body}</p>
            {benefit && letter.options.some((o) => o.effect) && (
              <p>A new six-week benefit replaces the current one.</p>
            )}
            {letter.options.some((o) => o.order) && (
              <div className="ledger-detail">
                {wine ? (
                  <label>
                    Release to supply
                    <select
                      value={wine.id}
                      onChange={(e) => setChoice(Number(e.target.value))}
                    >
                      {available.map((w) => (
                        <option key={w.id} value={w.id}>
                          {w.label} · Y{w.year} #{w.release} · {saleStock(w)}{' '}
                          available
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <p>
                    No selling stock available yet. Private bottles are
                    protected.
                  </p>
                )}
              </div>
            )}
            {letter.options.map((o, i) => {
              const blocked =
                (o.cost ?? 0) > s.cash
                  ? 'Insufficient cash'
                  : o.order && (!wine || saleStock(wine) < o.order)
                    ? 'Needs more bottles'
                    : '';
              return (
                <div key={i} className="ledger-entry">
                  <div>
                    <strong>{o.name}</strong>
                    <p>
                      {[
                        o.cost && money(o.cost) + ' cost',
                        o.order &&
                          (o.price ? 'Sell ' : 'Give ') +
                            o.order +
                            ' bottles' +
                            (o.price ? ' for ' + money(o.price * o.order) : ''),
                        o.prestige && '+' + o.prestige + ' Prestige',
                        o.knowledge && '+' + o.knowledge + ' knowledge',
                        o.effect && rewards[o.effect] + ' for six weeks',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <div>
                    <button
                      aria-label={'Choose ' + o.name}
                      className="button secondary"
                      disabled={!!blocked}
                      onClick={() =>
                        dispatch({
                          type: 'reply',
                          index: invite.index,
                          option: i,
                          wine: wine?.id,
                        })
                      }
                    >
                      {blocked || 'Choose'}
                    </button>
                  </div>
                </div>
              );
            })}
            <button
              className="text-button"
              onClick={() =>
                dispatch({ type: 'reply', index: invite.index, option: -1 })
              }
            >
              Decline invitation
            </button>
          </div>
        </details>
      )}
      {benefit && (
        <p>
          {rewards[benefit.effect]} · {benefit.through - s.week + 1} weeks left
        </p>
      )}
    </aside>
  );
}
