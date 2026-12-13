import type { View } from './Panels';

function Vine() {
  return (
    <>
      <path
        d="M33 31Q38 13 48 6M34 23Q22 12 18 16T19 22"
        stroke="#876642"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M38 21Q53 9 65 18L60 21 65 26 56 28 56 34Q41 32 38 21Z"
        fill="#587646"
      />
      <path d="M38 21 58 25Q43 27 40 24Z" fill="#b6b45e" />
      <path
        d="M40 17Q29 6 10 8L15 13 8 16 13 20 7 24Q22 26 30 17Z"
        fill="#819348"
      />
    </>
  );
}

const scenes = {
  estate: (
    <>
      <Vine />
      {[
        [28, 25],
        [40, 27],
        [18, 31],
        [31, 36],
        [45, 38],
        [22, 43],
        [36, 48],
        [25, 55],
      ].map(([x, y], i) => (
        <g key={x}>
          <circle
            cx={x}
            cy={y}
            r="7.6"
            fill={i % 3 === 1 ? '#703449' : '#4d2f41'}
          />
          <circle cx={x - 1} cy={y - 2} r="5.3" fill="#953f58" />
          <path
            d={`M${x - 4} ${y - 2}q1-3 4-3`}
            stroke="#e1a08d"
            fill="none"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </g>
      ))}
    </>
  ),
  cellar: (
    <g transform="rotate(10 36 32)">
      <path d="M14 13Q7 34 14 55Q33 63 54 55Q62 34 54 13Z" fill="#b5743e" />
      <path d="M22 14Q16 37 22 57L36 59 35 14" fill="#df9e52" />
      <path d="M49 13Q54 36 47 57L54 55Q62 34 54 13Z" fill="#834831" />
      <path
        d="M29 15Q27 36 29 59M42 16Q46 34 41 58"
        fill="none"
        stroke="#754733"
      />
      <path
        d="M13 20Q34 27 56 20M12 46Q33 53 56 46"
        stroke="#334337"
        strokeWidth="5"
        fill="none"
      />
      <ellipse
        cx="34"
        cy="13"
        rx="21"
        ry="6"
        fill="#f1c27f"
        stroke="#755239"
        strokeWidth="2.5"
      />
      <circle cx="35" cy="36" r="3" fill="#714733" />
    </g>
  ),
  market: (
    <>
      <path
        d="M19 7H29V21C29 29 37 28 37 37V58Q24 62 11 58V37C11 28 19 29 19 21Z"
        fill="#254338"
      />
      <path d="M18 6H30V20H18Z" fill="var(--wine)" />
      <path d="M16 35V55" stroke="#709272" strokeWidth="3" />
      <path d="M11 38H37V53H11Z" fill="#e6c994" />
      <circle cx="24" cy="45" r="5" fill="var(--wine)" />
      <path
        d="M52 47V59M45 59H59M43 27H61C66 55 38 55 43 27Z"
        stroke="#667c73"
        strokeWidth="2"
        fill="none"
      />
      <path d="M44 35H60C60 51 44 51 44 35" fill="var(--wine)" />
    </>
  ),
  improvements: (
    <>
      <path d="M10 56V35L28 18 47 35V56Z" fill="#ddb077" />
      <path d="M28 18 49 35H59V56H31Z" fill="#bf834d" />
      <path d="M6 36 27 15H50L66 36Z" fill="#a04537" />
      <path d="M10 36 27 20 43 36V56H10Z" fill="#f1d4a1" />
      <path
        d="M22 56V44a5 5 0 0 1 10 0V56M24 30h6v6H24Zm23 13h6v8h-6Z"
        fill="#55443a"
      />
      <path
        d="M54 52Q65 19 69 52ZM3 55Q2 27 9 13Q17 42 13 55Z"
        fill="#506b44"
      />
      <path d="M5 56H67" stroke="#909952" strokeWidth="3" />
    </>
  ),
  research: (
    <>
      <path
        d="M15 9H31M18 10V29L6 51Q4 57 10 57H39Q45 57 42 51L28 29V10"
        stroke="#4f7262"
        fill="#dce5cf"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M16 38 31 36 40 53Q39 55 37 55H11Q7 55 10 50Z" fill="#b45852" />
      <path
        d="M45 56Q40 27 58 15"
        stroke="#796039"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M45 42Q30 36 36 20Q49 28 45 42ZM46 44Q51 28 66 30Q62 45 46 44Z"
        fill="#527554"
      />
      <path d="M50 24Q49 9 65 6Q65 20 50 24Z" fill="#9b9c42" />
      <circle cx="18" cy="45" r="2" fill="#efc18b" />
      <circle cx="24" cy="34" r="2.5" fill="#b45852" />
    </>
  ),
  journal: (
    <g transform="rotate(-9 32 32)">
      <rect x="13" y="10" width="42" height="50" rx="4" fill="#704333" />
      <rect x="15" y="12" width="39" height="45" rx="3" fill="#f2d6a5" />
      <rect x="12" y="7" width="41" height="46" rx="3" fill="#84423c" />
      <path d="M18 8V52M23 13H48V46H23Z" stroke="#e2aa59" fill="none" />
      <path d="M36 39Q43 11 64 11L57 22 52 23 53 26Z" fill="#a6985f" />
      <path d="M31 42 58 16" stroke="#efd9a3" strokeWidth="1.8" />
      <path d="M36 54H43V64L39 61 36 64Z" fill="#b98b3e" />
    </g>
  ),
};

export function DepartmentArt({ view }: { view: View }) {
  return (
    <svg className="department-art" viewBox="0 0 72 68" aria-hidden="true">
      {scenes[view]}
    </svg>
  );
}
