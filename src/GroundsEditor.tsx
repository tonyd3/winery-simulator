import { useState } from 'react';
import { categories, original, parts, prices, renovation } from './grounds';
import { getEstate, money, type GameState } from './game';
import type { Dispatch } from './Panels';
import EstateMap from './EstateMap';
import './grounds.css';

export function GroundsEditor({
  state,
  dispatch,
  onClose,
  selected,
}: {
  state: GameState;
  dispatch: Dispatch;
  onClose: () => void;
  selected: number;
}) {
  const estate = getEstate(state),
    current = estate.decor ?? original;
  const [plan, setPlan] = useState(current);
  const preview = {
    ...state,
    estates: state.estates.map((e) =>
      e === estate ? { ...estate, decor: plan } : e,
    ),
  };
  const cost = renovation(current, plan);
  const changed = categories.some((k) => current[k] !== plan[k]);
  return (
    <div className="grounds-editor">
      <div className="grounds-preview" inert aria-hidden="true">
        <EstateMap
          state={preview}
          selected={selected}
          onCellar={() => {}}
          onSelect={() => {}}
          preview
        />
      </div>
      <p>
        Previewing {estate.name}. Changes are cosmetic. Each new installation
        costs the listed price. Restoring the original is free.
      </p>
      <div className="grounds-fields">
        {categories.map((k) => (
          <label key={k}>
            {parts[k][0]} <small>{money(prices[k])} per change</small>
            <select
              value={plan[k]}
              onChange={(ev) =>
                setPlan({ ...plan, [k]: Number(ev.target.value) })
              }
            >
              {parts[k].slice(1).map((label, i) => (
                <option key={label} value={i}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        ))}
        <button className="text-button" onClick={() => setPlan(original)}>
          Restore originals
        </button>
      </div>
      <div className="grounds-actions">
        <span aria-live="polite">
          {state.cash < cost
            ? 'Need ' + money(cost - state.cash) + ' more'
            : money(state.cash - cost) + ' remaining'}
        </span>
        <button
          disabled={!changed || state.cash < cost}
          className="button primary"
          onClick={() => {
            if (dispatch({ type: 'renovate', estate: estate.id, decor: plan }))
              onClose();
          }}
        >
          Apply changes · {money(cost)}
        </button>
      </div>
    </div>
  );
}
