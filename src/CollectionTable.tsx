import { useState } from 'react';
import type { Dispatch } from './Panels';
import { calendar, money } from './game';
import type { GameState, Wine } from './game';
import { releaseTasting } from './wineSensory';
import { vintage } from './winemaking';
import { bid, flightIssue, decorated } from './collection';
import { privateStock } from './bottleStorage';
export function CollectionTable({
  state,
  wines,
  dispatch,
}: {
  state: GameState;
  wines: Wine[];
  dispatch: Dispatch;
}) {
  const [ids, setIds] = useState<number[]>([]);
  const [confirm, setConfirm] = useState<'open' | 'auction' | null>(null);
  const [occasion, setOccasion] = useState('');
  const [awards, filter] = useState(false);
  const shown = wines.filter((w) => !awards || decorated(state, w));
  const selected = shown
    .filter((w) => ids.includes(w.id))
    .sort((a, b) => a.year - b.year);
  const issue = flightIssue(selected);
  const price = selected.length === 1 ? bid(state, selected[0]) : 0;
  const reset = () => {
    setConfirm(null);
    setIds([]);
    setOccasion('');
  };
  return (
    <details className="ledger-detail">
      <summary>Tasting table & collector auction</summary>
      <p>
        Open a keepsake or compare two to five vintages of one line. The Vintage
        book records the occasion.
      </p>
      <label>
        <input
          type="checkbox"
          checked={awards}
          onChange={(e) => {
            filter(e.target.checked);
            reset();
          }}
        />{' '}
        Award winners only
      </label>
      {!shown.length && <p>No medals or cup podiums in this collection.</p>}
      <div className="tasting-options">
        {shown.map((w) => (
          <label key={w.id}>
            <input
              type="checkbox"
              disabled={ids.length >= 5 && !ids.includes(w.id)}
              checked={ids.includes(w.id)}
              onChange={(e) => {
                setConfirm(null);
                setIds(
                  e.target.checked
                    ? [...ids, w.id]
                    : ids.filter((i) => i !== w.id),
                );
              }}
            />
            {w.label} · {vintage(w.components)} #{w.release} · {privateStock(w)}{' '}
            kept{decorated(state, w) ? ' · Award winner' : ''}
          </label>
        ))}
      </div>
      {selected.map((w) => {
        const profile = releaseTasting(w, state);
        return (
          <div className="ledger-entry" key={w.id}>
            <div>
              <strong>
                {w.label} · {vintage(w.components)} · {w.quality} points
              </strong>
              <p>
                {profile.aromas.join(' · ')}. {profile.palate}
              </p>
            </div>
            <div>{w.design.note}</div>
          </div>
        );
      })}
      <p>
        {state.auctionYear === calendar(state.week).year
          ? 'Annual lot sold. Bidding reopens in spring.'
          : 'One auction bottle per year. Select a wine at least three vintages old with 90+ points, an award, or entirely legendary fruit.'}
      </p>
      {issue ? (
        <p role="status">{issue}</p>
      ) : confirm ? (
        <div className="ledger-entry">
          <div>
            {confirm === 'open' && (
              <label>
                Occasion (optional)
                <input
                  type="text"
                  placeholder="Our first anniversary"
                  value={occasion}
                  maxLength={64}
                  onChange={(e) => setOccasion(e.target.value)}
                />
              </label>
            )}
            <strong>
              {confirm === 'open'
                ? 'Permanently open one bottle of each selected release?'
                : 'Sell one private bottle for ' + money(price) + '?'}
            </strong>
            <p>
              This removes {confirm === 'open' ? selected.length : 1} from your
              collection and warehouse.
            </p>
          </div>
          <div>
            <button className="text-button" onClick={() => setConfirm(null)}>
              Cancel
            </button>
            <button
              className="button primary"
              disabled={confirm === 'auction' && !price}
              onClick={() => {
                if (
                  dispatch(
                    confirm === 'open'
                      ? {
                          type: 'openFlight',
                          ids: selected.map((w) => w.id),
                          occasion,
                        }
                      : { type: 'auction', id: selected[0].id },
                  )
                )
                  reset();
              }}
            >
              {confirm === 'open' ? 'Confirm opening' : 'Confirm auction'}
            </button>
          </div>
        </div>
      ) : (
        <div className="cellar-recipe-actions">
          <button className="button primary" onClick={() => setConfirm('open')}>
            {selected.length > 1 ? 'Host vertical tasting' : 'Open one bottle'}
          </button>
          {price > 0 && (
            <button
              className="button secondary"
              onClick={() => setConfirm('auction')}
            >
              Auction one · {money(price)}
            </button>
          )}
        </div>
      )}
    </details>
  );
}
