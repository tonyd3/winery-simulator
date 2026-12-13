import { useState } from 'react';
import type { GameState } from './game';
import type { Dispatch } from './Panels';
import { styles, fitsStyle, styleBoost } from './houseStyle';
import type { Style } from './houseStyle';
import { saleStock } from './bottleStorage';
export function Signature({
  state,
  dispatch,
}: {
  state: GameState;
  dispatch: Dispatch;
}) {
  const current = state.signature;
  const [style, setStyle] = useState<Style>(current?.style ?? 'elegant');
  const matches = state.wines.filter(
    (w) => saleStock(w) && fitsStyle(state, w, style),
  );
  const wait = current ? current.since + 12 - state.week : 0;
  return (
    <details className="ledger-detail">
      <summary>
        House style ·{' '}
        {current
          ? styles[current.style][0] +
            ' · ' +
            current.followers +
            ' followers · +' +
            styleBoost(current.followers) +
            '% demand for matching wines'
          : 'Choose your signature'}
      </summary>
      <div className="ledger-entry">
        <div>
          <label>
            Audience
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value as Style)}
            >
              {(Object.keys(styles) as Style[]).map((id) => (
                <option key={id} value={id}>
                  {styles[id][0]}
                </option>
              ))}
            </select>
          </label>
          <strong>{styles[style][1]}</strong>
          <p>
            Matching shop wines gain 10% demand. Every matching bottle sold in
            the shop brings one follower, up to 1,000. Each 25 followers adds
            another percentage point.
          </p>
        </div>
        <div>
          <strong>{matches.length} matching releases</strong>
          <p>
            {matches
              .slice(0, 4)
              .map((w) => w.label + ' #' + w.release)
              .join(', ') || 'Try a different style or bottle a new wine.'}
          </p>
          {current?.style !== style && (
            <>
              <p>
                {wait > 0
                  ? 'You can change styles in ' + wait + ' weeks.'
                  : 'Commit for 12 weeks. Changing styles resets followers.'}
              </p>
              <button
                className="button secondary"
                disabled={wait > 0}
                onClick={() => dispatch({ type: 'signature', style })}
              >
                Adopt {styles[style][0]}
              </button>
            </>
          )}
        </div>
      </div>
    </details>
  );
}
