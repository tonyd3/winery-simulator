import { StaffPortrait } from './StaffPortrait';
import { useState } from 'react';
import { people, roles, candidates, payroll, level, fieldRole } from './staff';
import type { Employee, Role } from './staff';
import { money, upkeep, getEstate } from './game';
import type { GameState } from './game';
import type { Dispatch } from './Panels';

type Props = { state: GameState; dispatch: Dispatch };
function Person({ id, skill }: { id: number; skill: number }) {
  const p = people[id];
  return (
    <div className="staff-identity">
      <StaffPortrait id={id} />
      <div>
        <span className="eyebrow">
          {p.origin} · {p.years} {p.years === 1 ? 'year' : 'years'} prior
          experience
        </span>
        <h3>{p.name}</h3>
        <strong>
          {p.role} · Level {skill}
        </strong>
        <p>
          {p.color} wine specialist ·{' '}
          {p.role === 'Winemaker'
            ? '+' + skill + ' quality when starting fermentation'
            : p.role === 'Sommelier'
              ? '+' +
                skill * 7 +
                '% shop demand for wines led by this grape color'
              : '+' +
                skill +
                ' harvest quality for these grapes at the assigned estate'}
        </p>
      </div>
    </div>
  );
}
function Member({ state, dispatch, member: e }: Props & { member: Employee }) {
  const p = people[e.id];
  const [confirm, setConfirm] = useState(false);
  return (
    <article className="ledger-entry">
      <div>
        <Person id={p.id} skill={level(e, state.week)} />
        <p>
          {state.week - e.joined} weeks on staff ·{' '}
          {fieldRole(p.role) ? getEstate(state, e.estate).name : 'All estates'}
        </p>
        {fieldRole(p.role) && (
          <>
            {(['tend', 'pick'] as const).map((k) => (
              <label key={k}>
                {k === 'tend'
                  ? 'Tend below vine health'
                  : 'Harvest at ripeness'}
                <select
                  value={e[k]}
                  onChange={(ev) =>
                    dispatch({
                      type: 'delegate',
                      id: e.id,
                      tend: e.tend,
                      pick: e.pick,
                      [k]: Number(ev.target.value),
                    })
                  }
                >
                  {[0, 80, 95, 100].map((n) => (
                    <option key={n} value={n}>
                      {n ? n + '%' : 'Manual'}
                    </option>
                  ))}
                </select>
              </label>
            ))}
            <p>
              After each weekly bill, tend first and pick into fresh stock at
              normal costs, leaving one week of upkeep. Process the grapes
              yourself. Watch the winter deadline.
            </p>
          </>
        )}
      </div>
      <div>
        <strong>{money(p.salary)} / week</strong>
        <p>{confirm ? 'Experience here will be lost.' : 'On payroll'}</p>
        {confirm && (
          <button className="text-button" onClick={() => setConfirm(false)}>
            Cancel
          </button>
        )}
        <button
          className="button secondary"
          onClick={() =>
            confirm
              ? dispatch({ type: 'dismissStaff', id: e.id })
              : setConfirm(true)
          }
        >
          {confirm ? 'Confirm dismissal' : 'Dismiss'}
        </button>
      </div>
    </article>
  );
}
export function Team({ state, dispatch }: Props) {
  const [role, setRole] = useState<Role>('Winemaker');
  const [target, assign] = useState(2);
  const estate = role === 'Estate director' ? target : 1;
  const team = state.staff?.team ?? [];
  const filled = team.some(
    (e) => people[e.id].role === role && e.estate === estate,
  );
  return (
    <section className="operations-page">
      <div className="section-intro">
        <div>
          <h2>Estate team</h2>
          <p>
            Payroll {money(payroll(state))} of {money(upkeep(state))} weekly
            upkeep. Each year on staff adds a level, up to four. One winemaker
            and sommelier serve all estates. A vineyard manager runs the home
            vineyard and directors run regional estates.
          </p>
        </div>
      </div>
      {team.map((e) => (
        <Member key={e.id} member={e} state={state} dispatch={dispatch} />
      ))}
      <div className="ledger-entry">
        <div>
          <h3>Recruitment · {people.length} specialists</h3>
          <p>
            New candidates each season. A paid search refreshes every role
            immediately.
          </p>
          <label>
            Position
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
            >
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          {role === 'Estate director' &&
            (state.estates.length > 1 ? (
              <label>
                Regional assignment
                <select
                  value={target}
                  onChange={(e) => assign(Number(e.target.value))}
                >
                  {state.estates.slice(1).map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.name}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <p>Acquire a second estate to hire a director.</p>
            ))}
        </div>
        <div>
          {state.staff ? (
            <button
              className="button secondary"
              disabled={state.cash < 60}
              onClick={() => dispatch({ type: 'scout' })}
            >
              New shortlist · $60
            </button>
          ) : (
            <button
              className="button primary"
              onClick={() =>
                dispatch({
                  type: 'openHiring',
                  seed: crypto.getRandomValues(new Uint32Array(1))[0],
                })
              }
            >
              Meet candidates
            </button>
          )}
        </div>
      </div>
      {candidates(state, role).map((p) => (
        <article className="ledger-entry" key={p.id}>
          <div>
            <Person id={p.id} skill={p.level} />
          </div>
          <div>
            <strong>{money(p.salary)} / week</strong>
            <p>
              {filled
                ? 'Position filled'
                : state.cash < p.fee
                  ? 'Insufficient cash'
                  : 'Upkeep after hire · ' +
                    money(upkeep(state) + p.salary) +
                    '/week'}
            </p>
            <button
              className="button primary"
              disabled={
                filled || state.cash < p.fee || estate > state.estates.length
              }
              aria-label={'Hire ' + p.name + ' for ' + money(p.fee)}
              onClick={() => dispatch({ type: 'hire', id: p.id, estate })}
            >
              Hire · {money(p.fee)}
            </button>
          </div>
        </article>
      ))}
    </section>
  );
}
