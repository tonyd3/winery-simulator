import { people, fieldRole } from './staff';

// A stable illustration travels with the person from the shortlist to payroll.
export function StaffPortrait({ id }: { id: number }) {
  const p = people[id];
  const seed = (id * 173 + 57) % 256;
  const complexion = ['#f3bd89', '#c78259', '#975636', '#e3a177'][seed % 4];
  const coat = ['#365951', '#824051', '#45536a', '#9b5636'][(seed >> 2) % 4];
  const hair = ['#49322e', '#8e492d', '#2d3032', '#bd813c'][(seed >> 4) % 4];
  const cut = seed >> 6;
  const glasses = p.years % 3 === 0;
  return (
    <svg width="76" height="84" viewBox="0 0 76 84" aria-hidden="true">
      <path
        fill={['#e7d9b4', '#e5d4bc', '#d3ddc7'][p.years % 3]}
        d="M0 84V38a38 38 0 1 1 76 0V84Z"
      />
      <circle cx="57" cy="23" r="10" fill="#fff3cf" />
      {cut === 2 && <path d="M14 59Q18 6 37 11Q64 7 63 62Z" fill={hair} />}
      {cut === 3 && <circle cx="49" cy="16" r="11" fill={hair} />}
      <path fill={coat} d="M5 84Q7 66 17 63L32 57H45L61 63Q70 66 72 84Z" />
      <path fill={complexion} d="M31 44H46V60L38 69L30 60Z" />
      <path d="M31 50L46 46V55L31 61Z" fill="#744131" opacity=".38" />
      <path
        d="M28 57L38 68L48 57L53 60L45 74L38 69L31 74L23 60Z"
        fill="#fff2d7"
      />
      <path
        d="M36 72H40L42 84H34Z"
        fill={p.role === 'Sommelier' ? '#e8af64' : '#1b30292b'}
      />
      <g transform={id % 3 === 0 ? 'translate(76 0) scale(-1 1)' : undefined}>
        <path
          d="M19 38Q12 32 17 44L23 48L26 52Q37 65 50 53L55 43Q63 40 59 34L55 35Q56 11 36 13Q19 14 19 38Z"
          fill={complexion}
        />
        <path
          d="M21 32Q22 51 40 57Q25 58 21 43ZM36 38L32 45H38Z"
          fill="#6f392c"
          opacity=".3"
        />
        <path
          d={
            [
              'M20 39Q7 9 35 12Q59 6 56 34L49 24Q36 31 25 27Z',
              'M20 40Q11 31 17 23Q13 13 25 15Q25 7 35 11Q44 3 51 12Q65 13 55 36L48 25Q33 31 23 28Z',
              'M18 40Q10 10 38 10Q61 9 57 39Q48 30 43 20Q39 30 24 34L23 42Z',
              'M21 41Q10 20 25 15Q51 1 56 30L55 36L49 24Q39 30 25 27Z',
            ][cut]
          }
          fill={hair}
        />
        <path
          d="M24 35Q28 32 32 34M40 34Q45 32 49 35M33 49Q37 52 42 48"
          fill="none"
          stroke="#512d25"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <g fill="#2d2c29">
          <circle cx="29" cy="38.5" r="1.5" />
          <circle cx="44" cy="38.5" r="1.5" />
        </g>
        {glasses && (
          <g fill="none" stroke="#344039" strokeWidth="1.5">
            <circle cx="29" cy="39" r="5.5" />
            <circle cx="44" cy="39" r="5.5" />
            <path d="M34 38H38M49 37L55 35" />
          </g>
        )}
        {fieldRole(p.role) && (
          <>
            <path d="M17 25L22 10Q38 5 52 10L58 25Z" fill="#d49a4b" />
            <path d="M18 19H56L58 24H17Z" fill={coat} />
            <ellipse cx="37" cy="25" rx="31" ry="4" fill="#f6c97b" />
          </>
        )}
      </g>
    </svg>
  );
}
