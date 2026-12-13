import { useState } from 'react';
import { Trophy } from 'lucide-react';
import type { GameState } from './game';
import { calendar, money } from './game';
import {
  classes,
  qualifies,
  entryFee,
  cupName,
  podium,
  rivals,
} from './competition';
import type { Class, Entry } from './competition';
import type { Dispatch } from './Panels';
import { WineBottle } from './WinePresentation';

import type { LabelDesign } from './winemaking';
import { REGION_IDS, REGIONS } from './catalog';
const rivalDesigns: LabelDesign[] = [
  { style: 'estate', bottle: 'shouldered', color: 'claret' },
  { style: 'heritage', bottle: 'rounded', color: 'ochre', finish: 'wax' },
  { style: 'modern', bottle: 'shouldered', color: 'ink' },
  { style: 'botanical', bottle: 'slender', color: 'olive' },
  { style: 'parcel', bottle: 'flask', color: 'terracotta' },
  { style: 'vintage', bottle: 'tapered', color: 'dusk' },
  { style: 'botanical', bottle: 'shouldered', color: 'claret', paper: 'ivory' },
  { style: 'estate', bottle: 'rounded', color: 'olive' },
];
function CupBottles({ entry: e }: { entry: Entry }) {
  const first = e.standings?.[0];
  const rival = rivals.findIndex(([estate]) => estate === first?.estate);
  const home = e.standings?.find((p) => p.home);
  return (
    <div className="cup-bottles">
      <figure>
        <WineBottle
          name={e.wine.name}
          estate={e.wine.estate}
          release={e.release}
          founded={e.founded}
          design={e.design}
          white={e.white}
          year={e.vintage}
        />
        <figcaption>
          {first?.home ? 'Winner' : 'Your entry'}
          {home ? ' · ' + home.points : ''}
        </figcaption>
      </figure>
      {first && !first.home && rival >= 0 && (
        <figure>
          <WineBottle
            name={first.name}
            estate={first.estate}
            release={e.year}
            founded={1}
            design={rivalDesigns[rival]}
            white={rival === 3}
            year={'Year ' + e.year}
          />
          <figcaption>Winner · {first.points}</figcaption>
        </figure>
      )}
    </div>
  );
}

export function AnnualCup({
  state,
  dispatch,
}: {
  state: GameState;
  dispatch: Dispatch;
}) {
  const [category, choose] = useState<Class>('Wine of the year');
  const [id, pick] = useState<number>();
  const [limit, show] = useState(5);
  const { year, week } = calendar(state.week);
  const eligible = state.wines.filter((w) => qualifies(w, category));
  const selected = eligible.find((w) => w.id === id) ?? eligible[0];
  const history = state.cups ?? [];
  const entered = history.find((e) => e.year === year);
  return (
    <section className="operations-page">
      <div className="section-intro cup-heading">
        <div>
          <h2>International wine cup</h2>
          <p>
            One entry per year, by week 11. Eight rival houses compete in week
            12. The jury may shift your score by up to four points. Ties favor
            your estate. Podium finishes earn 15, 7 or 3 Prestige.
          </p>
        </div>
        <Trophy size={32} color="var(--ochre)" aria-hidden="true" />
      </div>
      {!entered && week < 12 ? (
        <div className="ledger-entry">
          <div>
            <label>
              Competition
              <select
                value={category}
                onChange={(e) => choose(e.target.value as Class)}
              >
                {classes.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <p>
              {
                {
                  'Best value': 'Average recorded sale price of $25 or less.',
                  'Best in region':
                    'One estate. Visiting houses compete in your region.',
                  'Best varietal': 'A single grape variety.',
                  'Best blend': 'Two or more grape varieties.',
                  'Wine of the year': 'Open to all wines. The toughest field.',
                }[category]
              }{' '}
              Choose a release with selling stock. No bottles consumed.
            </p>
            {selected ? (
              <label>
                Entry
                <select
                  value={selected.id}
                  onChange={(e) => pick(Number(e.target.value))}
                >
                  {eligible.map((w) => (
                    <option value={w.id} key={w.id}>
                      {w.label} · Y{w.year} #{w.release} · {w.quality} points
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <p>No eligible releases yet.</p>
            )}
          </div>
          <div>
            <strong>
              Year {year} · Week {week}
            </strong>
            <p>
              {state.cash < entryFee ? 'Insufficient cash' : 'Entry is final'}
            </p>
            <button
              className="button primary"
              disabled={!selected || state.cash < entryFee}
              onClick={() =>
                dispatch({ type: 'enterCup', id: selected.id, category })
              }
            >
              Enter cup · {money(entryFee)}
            </button>
          </div>
        </div>
      ) : (
        <p>
          {entered && !entered.standings
            ? 'Entered · Results in week 12'
            : 'Entries reopen in spring.'}
        </p>
      )}
      <details className="ledger-detail">
        <summary>Meet the rival houses</summary>
        {rivals.map(([name, wine, specialty], i) => (
          <p key={name}>
            <b>{name}</b> · {REGIONS[REGION_IDS[i]].name} · {wine} · {specialty}{' '}
            ·{' '}
            {
              history.filter(
                (e) => e.standings?.[0].estate === name && !e.standings[0].home,
              ).length
            }{' '}
            wins against you
          </p>
        ))}
      </details>
      <h3>
        Trophy room · {history.filter((e) => podium(e) > 0).length} podium
        finishes
      </h3>
      {!history.length && (
        <p className="subtle">
          Your competition bottles and annual standings will appear here.
        </p>
      )}
      {history.slice(0, limit).map((e) => (
        <article key={e.year} className="ledger-entry cup-result">
          <div>
            <span className="eyebrow">
              Year {e.year} · {cupName(e)}
            </span>
            <h3>
              {e.wine.name} · #{e.release}
            </h3>
            {e.standings ? (
              <>
                <p>
                  <strong>
                    Place {e.standings.findIndex((p) => p.home) + 1} · +
                    {podium(e)} Prestige
                  </strong>
                </p>
                <p>
                  Winner · {e.standings[0].estate} · {e.standings[0].name}
                </p>
                <details>
                  <summary>Full standings</summary>
                  {e.standings.map((p, i) => (
                    <p key={i}>
                      <b>
                        {i + 1}. {p.home ? 'Your entry' : p.estate}
                      </b>{' '}
                      · {p.name} · {p.points} points
                    </p>
                  ))}
                </details>
              </>
            ) : (
              <p>Awaiting the jury</p>
            )}
          </div>
          <CupBottles entry={e} />
        </article>
      ))}
      {history.length > limit && (
        <button className="button secondary" onClick={() => show(limit + 5)}>
          Show older cups
        </button>
      )}
    </section>
  );
}
