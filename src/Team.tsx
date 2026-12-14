import { canPromote, learners, personality, retireAt, salary } from './staff';
import { rivals } from './competition';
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
        <p>
          {personality(id).name} · {personality(id).aim}
        </p>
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
        {e.offerUntil && (
          <div className="ledger-detail">
            <strong>
              Offer from {rivals[e.id % rivals.length][0]} ·{' '}
              {e.offerUntil - state.week + 1} weeks to respond
            </strong>
            <p>
              Keep {p.name} with a permanent raise or a one-time bonus. Without
              a reply they’ll leave after the deadline.
            </p>
            <button
              className="button secondary"
              onClick={() =>
                dispatch({ type: 'retain', id: e.id, deal: 'raise' })
              }
            >
              Raise pay by {money(personality(e.id).raise)}/wk
            </button>{' '}
            <button
              className="button secondary"
              disabled={state.cash < personality(e.id).raise * 18}
              onClick={() =>
                dispatch({ type: 'retain', id: e.id, deal: 'bonus' })
              }
            >
              Pay bonus · {money(personality(e.id).raise * 18)}
            </button>{' '}
            <button
              className="text-button"
              onClick={() =>
                dispatch({ type: 'retain', id: e.id, deal: 'leave' })
              }
            >
              Let them go
            </button>
          </div>
        )}
        <details className="ledger-detail">
          <summary>
            {e.promoted ? 'Senior · Mentorship' : 'Career & promotion'}
          </summary>
          <p>
            Retirement in {Math.max(0, retireAt(e) - state.week)} weeks.
            {e.coached ? ' Mentored by a colleague.' : ''}
            {e.retained ? ' Rival offer resolved.' : ''}
          </p>
          {e.promoted ? (
            <>
              <p>
                Mentor one less experienced colleague per year. Each employee
                can receive one lesson worth one level, up to four.
              </p>
              {learners(state, e).length ? (
                learners(state, e).map((t) => (
                  <button
                    key={t.id}
                    className="button secondary"
                    onClick={() =>
                      dispatch({ type: 'mentor', id: e.id, student: t.id })
                    }
                  >
                    Mentor {people[t.id].name}
                  </button>
                ))
              ) : (
                <p>No lesson available.</p>
              )}
            </>
          ) : (
            <>
              <p>
                After three weeks and meeting their ambition, promote to senior
                for one extra level and mentoring privileges. Seniors attract no
                new rival offers.
              </p>
              <button
                className="button secondary"
                disabled={!canPromote(state, e)}
                onClick={() => dispatch({ type: 'promote', id: e.id })}
              >
                Promote · +$20/wk
              </button>
            </>
          )}
        </details>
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
        <strong>{money(salary(e))} / week</strong>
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
            upkeep. Each year on staff adds a level up to four, or five for
            seniors. One winemaker and sommelier serve all estates. A vineyard
            manager runs the home vineyard and directors run regional estates.
          </p>
        </div>
      </div>
      {!!state.staff?.retired?.length && (
        <details className="ledger-detail">
          <summary>Retired colleagues · {state.staff.retired.length}</summary>
          {state.staff.retired.map((r) => (
            <p key={r.id}>
              {people[r.id].name} · {r.promoted ? 'Senior ' : ''}
              {people[r.id].role} · {r.tenure} weeks · Year{' '}
              {Math.ceil(r.week / 12)}
            </p>
          ))}
        </details>
      )}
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
