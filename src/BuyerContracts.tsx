import { useState } from 'react';
import { buyers, offer, suitsBuyer } from './contracts';
import { saleStock } from './bottleStorage';
import { money, calendar } from './game';
import type { GameState } from './game';
import type { Dispatch } from './Panels';
import './ledger.css';

type Props = { state: GameState; dispatch: Dispatch };
function Order({ state, dispatch, id }: Props & { id: number }) {
  const deal = offer(state, id);
  const wines = state.wines.filter(
    (w) => saleStock(w) > 0 && suitsBuyer(state, w, id),
  );
  const [picked, setPicked] = useState<number>();
  const selected =
    wines.find((w) => w.id === picked) ??
    wines.find((w) => saleStock(w) >= deal.bottles) ??
    wines[0];
  const active = deal.status === 'accepted';
  return (
    <article className="ledger-entry">
      <div>
        <span className="eyebrow">
          {deal.kind} ·{' '}
          {deal.loyalty >= 3
            ? 'Preferred partner'
            : deal.loyalty
              ? 'Returning customer'
              : 'Prospect'}{' '}
          · {deal.loyalty}/5
        </span>
        <h3>{deal.name}</h3>
        <p>{deal.brief}</p>
        {deal.status === 'open' && (
          <p>
            {wines.some((w) => saleStock(w) >= deal.bottles)
              ? 'Ready to supply from current stock.'
              : 'You’ll need a qualifying release with ' +
                deal.bottles +
                ' bottles available.'}
          </p>
        )}
        {active &&
          (!selected ? (
            <p>No matching release in selling stock yet.</p>
          ) : (
            <label>
              Delivery from
              <select
                value={selected.id}
                onChange={(e) => setPicked(Number(e.target.value))}
              >
                {wines.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.label} · Y{w.year} #{w.release} · {saleStock(w)}{' '}
                    available
                  </option>
                ))}
              </select>
            </label>
          ))}
      </div>
      <div>
        {active || deal.status === 'open' ? (
          <>
            <strong>
              {deal.bottles} bottles · {money(deal.total)}
            </strong>
            <p>
              Due by week {deal.week}
              {active && calendar(state.week).week === deal.week
                ? ' · Last call'
                : ''}
            </p>
            {active ? (
              <button
                className="button primary"
                aria-label={
                  'Deliver ' + deal.bottles + ' bottles to ' + deal.name
                }
                disabled={!selected || saleStock(selected) < deal.bottles}
                onClick={() =>
                  dispatch({ type: 'deliverOrder', buyer: id, id: selected.id })
                }
              >
                Deliver {deal.bottles} bottles
              </button>
            ) : (
              <button
                className="button secondary"
                aria-label={'Accept order from ' + deal.name}
                onClick={() => dispatch({ type: 'acceptOrder', buyer: id })}
              >
                Accept order
              </button>
            )}
          </>
        ) : (
          <strong>
            {deal.status === 'delivered'
              ? 'Delivered'
              : deal.status === 'missed'
                ? 'Missed deadline'
                : 'Closed'}{' '}
            · Returns next year
          </strong>
        )}
      </div>
    </article>
  );
}
export function Contracts({ state, dispatch }: Props) {
  return (
    <section className="operations-page">
      <div className="section-intro">
        <div>
          <h2>Buyer contracts</h2>
          <p>
            Supply one release per order. Accepting leaves shop stock on sale.
            Deliver on time to earn larger orders and $2 more per bottle each
            year, up to five levels. After three deliveries, preferred partners
            request exclusive wines and pay an extra $250 per order. A missed
            order costs one level.
          </p>
        </div>
      </div>
      {buyers.map((b, id) => (
        <Order key={b.name} id={id} state={state} dispatch={dispatch} />
      ))}
    </section>
  );
}
