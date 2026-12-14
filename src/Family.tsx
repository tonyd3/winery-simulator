import { useState } from 'react';
import { calendar, money, type GameState } from './game';
import {
  curriculum,
  lesson,
  handoverReady,
  paths,
  results,
  type Path,
} from './lineage';
import { HouseCrest } from './HouseCrest';
import { WineBottle } from './WinePresentation';
import type { Dispatch } from './Panels';
import './family.css';
type Props = { state: GameState; dispatch: Dispatch };
const year = (week: number) => calendar(week).year;
function Nomination({ state: s, dispatch }: Props) {
  const [founder, setFounder] = useState(''),
    [heir, setHeir] = useState('');
  const person = s.family?.head.name ?? founder.trim();
  return (
    <form
      className="ledger-detail"
      onSubmit={(e) => {
        e.preventDefault();
        dispatch({ type: 'nominate', founder, name: heir });
      }}
    >
      <h3>Name a successor</h3>
      <p>
        Train an heir in the vineyard, cellar and shop. Teach one lesson per
        year, then pass down the estate in a winter of your choosing. Family
        records begin when you name your first successor.
      </p>
      <div className="succession-fields">
        {!s.family && (
          <label>
            Current owner
            <input
              type="text"
              maxLength={32}
              value={founder}
              onChange={(e) => setFounder(e.target.value)}
              placeholder="Owner’s name"
            />
          </label>
        )}
        <label>
          Successor
          <input
            type="text"
            maxLength={32}
            value={heir}
            onChange={(e) => setHeir(e.target.value)}
            placeholder="Next generation"
          />
        </label>
      </div>
      <button
        className="button primary"
        disabled={
          !person ||
          !heir.trim() ||
          person.toLowerCase() === heir.trim().toLowerCase()
        }
      >
        Begin apprenticeship
      </button>
    </form>
  );
}
function Transfer({ state: s, dispatch }: Props) {
  const [path, setPath] = useState<Path>('vineyard'),
    [wine, setWine] = useState(''),
    [note, setNote] = useState(''),
    [confirm, setConfirm] = useState(false);
  const heir = s.family!.heir!;
  if (!handoverReady(s))
    return (
      <div className="ledger-detail">
        <h3>Ready to lead</h3>
        <p>
          {heir.name} has completed all three lessons. Come back in winter to
          choose a specialty and transfer the estate.
        </p>
      </div>
    );
  return (
    <div className="ledger-detail">
      <h3>Pass the house to {heir.name}</h3>
      <p>
        All property, staff, debt, wine and records stay with the house. The new
        owner’s specialty replaces the current one.
      </p>
      <label>
        New owner’s specialty
        <select
          disabled={confirm}
          value={path}
          onChange={(e) => setPath(e.target.value as Path)}
        >
          {paths.map((k) => (
            <option key={k} value={k}>
              {curriculum[k].label}
            </option>
          ))}
        </select>
      </label>
      <strong>{curriculum[path].gift}</strong>
      <label>
        Family bottle
        <select
          disabled={confirm}
          value={wine}
          onChange={(e) => setWine(e.target.value)}
        >
          <option value="">No bottle</option>
          {s.wines.map((w) => (
            <option key={w.id} value={w.id}>
              {w.label} · Y{w.year} #{w.release} · {w.quality} points
            </option>
          ))}
        </select>
      </label>
      <p>The archive keeps the label and score. Your stock stays intact.</p>
      <label>
        Letter to {heir.name}
        <input
          disabled={confirm}
          type="text"
          maxLength={200}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What would you like them to remember?"
        />
      </label>
      {confirm ? (
        <>
          <p>This handover is permanent. {heir.name} will take over now.</p>
          <button
            className="button primary"
            onClick={() =>
              dispatch({
                type: 'handover',
                path,
                wine: wine ? Number(wine) : undefined,
                note,
              })
            }
          >
            Confirm handover
          </button>{' '}
          <button
            className="button secondary"
            onClick={() => setConfirm(false)}
          >
            Cancel
          </button>
        </>
      ) : (
        <button className="button primary" onClick={() => setConfirm(true)}>
          Review handover
        </button>
      )}
    </div>
  );
}
export function Family({ state: s, dispatch }: Props) {
  const f = s.family,
    a = f?.heir;
  const current = f && results(s);
  return (
    <section className="operations-page family">
      <div className="family-heading">
        <HouseCrest identity={s.houseIdentity ?? undefined} name={s.name} />
        <div>
          <span className="eyebrow">
            {s.name} · Generation {(f?.history.length ?? 0) + 1}
          </span>
          <h2>{f?.head.name ?? 'The family book'}</h2>
          {f && current && (
            <p>
              Since Year {year(f.head.since)} ·{' '}
              {current.bottled.toLocaleString()} bottled ·{' '}
              {current.sold.toLocaleString()} sold · {money(current.revenue)}{' '}
              revenue
            </p>
          )}
          {f?.head.specialty && (
            <strong>{curriculum[f.head.specialty].gift}</strong>
          )}
        </div>
      </div>
      {!a ? (
        <Nomination state={s} dispatch={dispatch} />
      ) : (
        <>
          <section className="ledger-detail">
            <span className="eyebrow">
              Apprentice since Year {year(a.week)}
            </span>
            <h3>{a.name}</h3>
            <p>
              Teach one lesson each year. Work since nomination counts toward
              every lesson. Senior staff teach their subject for free.
            </p>
            {paths.map((k) => {
              const l = lesson(s, k),
                c = curriculum[k];
              return (
                <div key={k} className="ledger-entry">
                  <div>
                    <strong>{c.label}</strong>
                    <p>
                      {l.done
                        ? 'Year ' +
                          year(l.done.week) +
                          ' · Taught by ' +
                          l.done.mentor
                        : c.task +
                          ' · ' +
                          l.achieved.toLocaleString() +
                          ' so far'}
                    </p>
                  </div>
                  <div>
                    {l.done ? (
                      <strong>Completed</strong>
                    ) : (
                      <>
                        <button
                          className="button secondary"
                          disabled={!!l.issue}
                          onClick={() => dispatch({ type: 'lesson', path: k })}
                        >
                          Teach {c.label} ·{' '}
                          {l.price ? money(l.price) : l.mentor}
                        </button>
                        {l.issue && <p>{l.issue}</p>}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
          {a.lessons.length === 3 && <Transfer state={s} dispatch={dispatch} />}
        </>
      )}
      {!!f?.history.length && (
        <section className="family-history">
          <h3>Earlier generations</h3>
          {f.history
            .slice()
            .reverse()
            .map((c, i) => (
              <article key={c.since} className="ledger-entry">
                <div>
                  <span className="eyebrow">
                    Generation {f.history.length - i} · Years {year(c.since)}–
                    {year(c.until)}
                  </span>
                  <h3>{c.name}</h3>
                  <p>
                    {c.results.harvested.toLocaleString()} kg harvested ·{' '}
                    {c.results.bottled.toLocaleString()} bottled ·{' '}
                    {c.results.sold.toLocaleString()} sold ·{' '}
                    {money(c.results.revenue)} revenue
                  </p>
                  <p>
                    Passed to {c.successor.name}. Teachers ·{' '}
                    {[
                      ...new Set(c.successor.lessons.map((l) => l.mentor)),
                    ].join(', ')}
                  </p>
                  {c.note && <blockquote>“{c.note}”</blockquote>}
                </div>
                {c.bottle && (
                  <figure>
                    <WineBottle
                      design={c.bottle.design}
                      name={c.bottle.name}
                      year={c.bottle.vintage}
                      release={c.bottle.release}
                      founded={c.bottle.founded}
                      estate={c.bottle.estate}
                      white={c.bottle.white}
                    />
                    <figcaption>
                      {c.bottle.name} · {c.bottle.quality} pts
                    </figcaption>
                  </figure>
                )}
              </article>
            ))}
        </section>
      )}
    </section>
  );
}
