import { useState } from 'react';
import { plans, tiers, seasonEnds, shipment, type Tier } from './club';
import { saleStock } from './bottleStorage';
import { calendar, money, type GameState } from './game';
import type { Dispatch } from './Panels';
import { PackageOpen } from 'lucide-react';

type Props = { state: GameState; dispatch: Dispatch };
function Circle({ state: s, dispatch, tier }: Props & { tier: Tier }) {
  const p = plans[tier],
    c = s.club?.[tier],
    due = seasonEnds(s.week);
  const [picked, choose] = useState(0);
  const available = s.wines.filter((w) => shipment(s, tier, w));
  const wine = available.find((w) => w.id === picked) ?? available[0];
  const offer = wine && shipment(s, tier, wine);
  const count = (c?.members ?? p.start) * p.box;
  return (
    <article className="ledger-entry">
      <div>
        <span className="eyebrow">
          {c ? c.members + ' members' : p.start + ' founding members'} ·{' '}
          {money(p.price * p.box)} per box
        </span>
        <h3>{p.name}</h3>
        <p>
          {p.box} bottles per member · {p.quality}+ points · {count} bottles{' '}
          {c?.shipped ? 'next season' : 'due by week ' + calendar(due).week}
        </p>
        {c && (
          <>
            <p>
              {c.boxes} boxes sent · {money(c.revenue)} earned
            </p>
            {c.last && <p>{c.last}</p>}
          </>
        )}
        {c &&
          !c.shipped &&
          (offer ? (
            <>
              <label>
                Release for {p.name}
                <select
                  value={wine.id}
                  onChange={(e) => choose(Number(e.target.value))}
                >
                  {available.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.label} · Y{w.year} #{w.release} · {w.quality} pts ·{' '}
                      {saleStock(w)} available
                    </option>
                  ))}
                </select>
              </label>
              <p>
                {offer.exclusive ? 'Members-only release · ' : ''}
                {offer.growth} new members for next season.{' '}
                {saleStock(wine) - count} bottles left for sale.
              </p>
            </>
          ) : (
            <p>
              No qualifying release has {count} bottles available. Private
              bottles stay in your collection.
            </p>
          ))}
      </div>
      <div>
        {c ? (
          c.shipped ? (
            <strong>Shipped this season</strong>
          ) : offer ? (
            <button
              className="button primary"
              onClick={() => dispatch({ type: 'shipClub', tier, id: wine.id })}
            >
              Ship {count} bottles · {money(offer.total)}
            </button>
          ) : (
            <strong>{due === s.week ? 'Last call' : 'Awaiting stock'}</strong>
          )
        ) : (
          <>
            <p>
              {s.cash < p.fee
                ? 'Insufficient funds'
                : due === s.week
                  ? 'First shipment due today'
                  : 'First shipment due this season'}
            </p>
            <button
              className="button secondary"
              disabled={s.cash < p.fee}
              onClick={() => dispatch({ type: 'startClub', tier })}
            >
              Launch {p.name} · {money(p.fee)}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
export function Club(props: Props) {
  return (
    <section className="operations-page">
      <div className="section-intro">
        <div>
          <h2>Wine club</h2>
          <p>
            Choose one release per tier each season. A missed shipment costs a
            quarter of your members, rounded up.
          </p>
        </div>
        <PackageOpen size={36} strokeWidth={1.3} aria-hidden="true" />
      </div>
      {tiers.map((t) => (
        <Circle key={t} {...props} tier={t} />
      ))}
      <details className="ledger-detail">
        <summary>Growing your membership</summary>
        <p>
          Each shipment attracts two new members. Earn two more for beating the
          score requirement by eight points, and three more with an active Wine
          club team. Each tier holds 100 members.
        </p>
        <p>
          For a members-only release, bottle exactly the requested number and
          send the entire unlisted run to the club. Exclusivity brings four more
          members.
        </p>
      </details>
    </section>
  );
}
