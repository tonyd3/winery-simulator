import { useId } from 'react';
import type { RegionId } from './catalog';
import { REGIONS } from './catalog';

export const SEASON_PALETTES: Record<
  string,
  {
    ground: string;
    meadow: string;
    soil: string;
    leaf: string;
    shade: string;
    light: string;
  }
> = {
  Spring: {
    ground: '#cfdda5',
    meadow: '#e0e8b9',
    soil: '#dbbf87',
    leaf: '#86a553',
    shade: '#557b48',
    light: '#aec867',
  },
  Summer: {
    ground: '#dfd89b',
    meadow: '#ede2ac',
    soil: '#d6b87e',
    leaf: '#658b4e',
    shade: '#3a6648',
    light: '#99b65a',
  },
  Autumn: {
    ground: '#e4c588',
    meadow: '#ecd4a2',
    soil: '#cb9c68',
    leaf: '#c57b39',
    shade: '#a05236',
    light: '#e9aa4a',
  },
  Winter: {
    ground: '#d9decd',
    meadow: '#e7eadc',
    soil: '#cbbda5',
    leaf: '#99a18a',
    shade: '#76836d',
    light: '#b8bba5',
  },
};

// The lane from the gate forks around River meadow. Both arms wind back to the winery.
const LANES = [
  'M483 122C472 176 385 170 315 214S96 305 99 367C102 437 321 504 423 565Q475 596 475 638C475 790 684 930 639 1310',
  'M475 124C481 174 626 221 697 260S870 333 852 388C833 447 620 518 519 571Q475 593 475 638',
  'M217 262C304 233 369 371 481 374S640 246 725 274',
  'M705 264Q805 313 845 277',
].join(' ');

export function EstateLanes() {
  return (
    <g fill="none" strokeLinecap="round" aria-hidden="true">
      <path
        d={LANES}
        stroke="#917947"
        strokeWidth="23"
        opacity=".16"
        transform="translate(0 3)"
      />
      <path d={LANES} stroke="#f6e5b8" strokeWidth="21" />
      <path d={LANES} stroke="#fff4d5" strokeWidth="13" opacity=".66" />
    </g>
  );
}

function Waterway({ region }: { region: 'bordeaux' | 'mosel' | 'mendoza' }) {
  const river = {
    bordeaux: 'M-900 -52C-340 85 65 133 18 421S-133 600 -18 975T62 1510',
    mosel:
      'M-900 -79L-232 98C241 203 -148 378 27 512S120 709 -31 903S-70 1342 18 1510',
    mendoza: 'M-900 -138Q-90 108 34 269Q101 351 20 450Q-14 496 41 563L782 1464',
  }[region];
  const width = { bordeaux: 88, mosel: 62, mendoza: 17 }[region];
  return (
    <g fill="none" strokeLinecap="round">
      <path d={river} stroke="#89ab79" strokeWidth={width + 38} opacity=".55" />
      <path d={river} stroke="#ebdfaa" strokeWidth={width + 11} />
      <path d={river} stroke="#70aeb1" strokeWidth={width} />
      <path d={river} stroke="#92c4be" strokeWidth={width * 0.72} />
      <path
        d={river}
        stroke="#e2eed4"
        strokeWidth="3"
        strokeDasharray="38 90 20 50"
        transform={`translate(${width * 0.19} 0)`}
      />
    </g>
  );
}

export function EstateTerrain({
  region,
  season,
  wet,
}: {
  region: RegionId;
  season: string;
  wet: boolean;
}) {
  const { ground } = SEASON_PALETTES[season];
  const { hill, sky } = REGIONS[region];
  const light = useId();
  return (
    <g
      aria-hidden="true"
      className={`estate-terrain season-${season.toLowerCase()}`}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <linearGradient
          id={light}
          x2="0"
          y1="-80"
          y2="180"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={wet ? '#b9cfcf' : '#acd4ce'} />
          <stop offset="1" stopColor={sky} />
        </linearGradient>
      </defs>
      <rect
        x="-900"
        y="-700"
        width="2800"
        height="1000"
        fill={`url(#${light})`}
      />
      <path
        fill="#fff7dc"
        opacity=".75"
        d="M-70 80Q-23 68 16 67Q43 30 78 56Q104 48 128 71Q207 76 222 84ZM680 51Q722 38 759 40Q777 14 811 30Q837 24 852 42L927 52Z"
      />
      {region === 'mendoza' ? (
        <>
          <path
            d="M-900 118L-120 178 61 28Q76 15 92 30L164 88 285 5Q298 -2 312 8L405 87 547 -14Q562 -26 582 -8L693 88 789 22Q805 11 821 23L1010 137 1900 102V420H-900Z"
            fill="#8ca4a7"
          />
          <path
            d="M37 48L62 27Q76 15 92 30L126 58 83 42 72 62 64 43ZM216 52L285 5Q298 -2 312 8L368 56 311 31 293 50 274 29ZM492 26L547 -14Q562 -26 582 -8L632 39 580 15 557 42 539 17ZM739 57L789 22Q805 11 821 23L888 64 823 42 793 60 780 43Z"
            fill="#fff9e8"
          />
          <path
            d="M-900 255Q12 202 202 116T486 152Q576 172 672 126T880 121T1900 119V470H-900Z"
            fill="#b9b99d"
          />
        </>
      ) : region === 'mosel' ? (
        <>
          <path
            d="M-900 201Q-100 -58 112 53T428 76T690 87Q766 150 955 77T1900 134V470H-900Z"
            fill="#809b87"
          />
          <path
            d="M-900 249Q-124 259 65 136T383 182Q495 264 703 152T1077 180T1900 201V490H-900Z"
            fill={hill}
          />
          <path
            d="M-123 264Q14 215 93 161T258 146M-88 269Q9 244 103 178T245 164M724 164Q869 80 1032 180M743 180Q864 106 1029 200M765 196Q904 138 1042 228"
            fill="none"
            stroke="#ccd0a0"
            strokeWidth="7"
          />
        </>
      ) : region === 'napa' ? (
        <>
          <path
            d="M-900 130C-300 194 -69 -21 72 51S190 18 268 64S401 158 515 85Q554 59 622 111C678 154 768 59 835 35C924 3 990 114 1134 97L1900 48V470H-900Z"
            fill="#81977c"
          />
          <path
            d="M-900 200Q-45 28 155 116T406 161C641 105 610 233 795 134S1070 182 1236 138L1900 85V470H-900Z"
            fill={hill}
          />
          <path
            d="M-130 197Q-55 147-20 154Q-5 127 32 137Q46 116 63 125Q93 96 134 127Q175 123 196 157Q61 149 -130 197ZM739 170Q755 139 793 141Q812 97 863 114Q894 78 937 107Q1002 88 1062 166Q935 131 739 170Z"
            fill="#658463"
          />
        </>
      ) : region === 'tuscany' ? (
        <>
          <path
            d="M-900 193C-640 218 -96 -60 243 102S507 112 680 70S942 161 1150 167L1900 116V470H-900Z"
            fill="#a4ae72"
          />
          <path
            d="M-900 230C-502 318 -40 55 285 176S675 44 941 152S1600 79 1900 180V470H-900Z"
            fill="#c7bd7b"
          />
          <path
            d="M-232 185C-58 242 76 97 231 181M742 150Q894 102 1100 219"
            fill="none"
            stroke="#f4deb2"
            strokeWidth="10"
          />
          <path
            d="M-60 231Q117 135 251 215M-30 246Q122 160 230 236M754 203Q921 130 1060 232M787 225Q931 163 1030 251"
            fill="none"
            stroke="#a5a36e"
            strokeWidth="5"
          />
        </>
      ) : region === 'rioja' ? (
        <>
          <path
            d="M-900 164L-40 122Q15 84 86 92T190 55Q224 24 312 44L427 116 571 71Q652 36 778 91L849 54Q883 37 942 75L1117 161 1900 130V470H-900Z"
            fill="#af9577"
          />
          <path
            d="M-900 178Q-107 217 64 144T426 151T723 135T1070 181L1900 106V470H-900Z"
            fill="#cfad83"
          />
          <path
            d="M-60 197Q119 94 308 161M-42 210Q120 112 281 176M681 172Q891 73 1124 246M702 184Q898 96 1102 249"
            fill="none"
            stroke="#ae7556"
            strokeWidth="8"
          />
        </>
      ) : region === 'barossa' ? (
        <>
          <path
            d="M-900 171Q-90 20 202 80T618 95T1066 129T1900 90V470H-900Z"
            fill="#b6a477"
          />
          <path
            d="M-900 183Q-235 281 104 159T501 179T946 145T1900 164V470H-900Z"
            fill="#d8b97e"
          />
          <path
            d="M-70 188C382 85 310 325 814 156Q990 118 1151 195"
            stroke="#f2d298"
            strokeWidth="9"
            fill="none"
          />
        </>
      ) : region === 'burgundy' ? (
        <>
          <path
            d="M-900 221C-416 218 -82 10 230 88S536 152 703 82S942 66 1144 116L1900 95V470H-900Z"
            fill={hill}
          />
          <path
            d="M-900 183Q-309 227 14 143T418 178T804 150T1190 178T1900 157V470H-900Z"
            fill="#c4c7a4"
          />
          <path
            d="M-40 180L113 124Q127 119 153 131L218 166M690 145L846 196Q872 205 899 182L1027 107"
            fill="none"
            stroke="#eee4c3"
            strokeWidth="8"
          />
        </>
      ) : (
        <>
          <path
            d="M-900 208C-490 183 -82 17 239 102S517 164 712 91S1095 130 1300 100L1900 117V470H-900Z"
            fill="#96b4a1"
          />
          <path
            d="M-900 210C-413 183 -126 59 85 112S324 106 470 148S653 171 795 137S1060 189 1240 165L1900 166V470H-900Z"
            fill={hill}
          />
          <path
            d="M-86 152Q22 104 184 143M-80 172Q18 127 158 158M802 142Q986 88 1182 212M823 154Q966 118 1162 224"
            fill="none"
            stroke="#819c63"
            strokeWidth="6"
            opacity=".6"
          />
        </>
      )}
      <path
        d="M-900 266Q-237 301 57 195T506 204T940 187T1332 201T1900 227V1570H-900Z"
        fill={ground}
      />
      <path
        d="M-900 392Q-37 59 275 250T747 249T1287 215T1900 185V418C1130 490 1097 149 817 301S459 494 240 338Q87 247 -130 407L-900 601Z"
        fill="#fff3c6"
        opacity=".24"
      />
      <path
        d="M-900 449Q-370 376 65 478C273 526 246 696 653 601Q855 563 1021 408T1900 416V1570H-900Z"
        fill="#638951"
        opacity=".13"
      />
      {region === 'bordeaux' || region === 'mosel' || region === 'mendoza' ? (
        <Waterway region={region} />
      ) : region === 'barossa' ? (
        <path
          d="M1900 152C1274 200 835 284 978 501S845 831 912 1430"
          fill="none"
          stroke="#c59f75"
          strokeWidth="37"
        />
      ) : region === 'burgundy' ? (
        <path
          d="M-100 426Q91 440 139 512L92 553M770 515L846 557 1022 453"
          fill="none"
          stroke="#ede6d2"
          strokeWidth="8"
        />
      ) : null}
      {wet && (
        <path
          className="estate-mist"
          d="M-900 201Q34 144 198 169T512 161T1140 190L1900 130V198Q861 179 705 201T213 199T-900 219Z"
          fill="#f4f3e4"
          opacity=".35"
        />
      )}
    </g>
  );
}
export function EstateTree({
  x,
  y,
  scale = 1,
  kind = 'oak',
  season,
}: {
  x: number;
  y: number;
  scale?: number;
  kind?: 'oak' | 'cypress' | 'olive' | 'gum' | 'poplar';
  season: string;
}) {
  const palette = SEASON_PALETTES[season];
  const bare = season === 'Winter' && (kind === 'oak' || kind === 'poplar');
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="9" cy="4" rx="23" ry="9" fill="#485b3820" />
      <path
        d={
          kind === 'gum'
            ? 'M0 2-6-31 3-73M-5-27-26-55M0-53 24-79'
            : kind === 'cypress' || (kind === 'poplar' && !bare)
              ? 'M0 0V-42'
              : 'M0 0Q-3 -16 0 -35M-1 -19Q-14 -27 -19 -40M-1 -27Q13 -33 19 -48'
        }
        fill="none"
        stroke={kind === 'gum' ? '#b6b69f' : '#897251'}
        strokeWidth={kind === 'gum' ? 6 : 4}
      />
      {!bare &&
        (kind === 'cypress' || kind === 'poplar' ? (
          <>
            <path
              d="M0-87C-10-63-16-29-10-17Q0-8 10-17C16-29 8-67 0-87Z"
              fill={kind === 'cypress' ? '#5c7856' : palette.leaf}
            />
            <path
              d="M0-87Q-5-33 1-11Q17-16 10-46Z"
              fill={kind === 'cypress' ? '#43654b' : palette.shade}
            />
          </>
        ) : kind === 'gum' ? (
          <g fill="#7c947d">
            <ellipse cx="4" cy="-76" rx="24" ry="16" />
            <ellipse cx="-24" cy="-56" rx="22" ry="13" />
            <ellipse cx="29" cy="-78" rx="20" ry="12" />
            <ellipse cx="19" cy="-50" rx="22" ry="12" fill="#91a089" />
          </g>
        ) : kind === 'olive' ? (
          <>
            <path
              d="M-31-26C-42-48-23-61-9-55C5-76 28-60 28-49C49-40 36-18 15-21Q-11-12-31-26Z"
              fill="#919c7c"
            />
            <path
              d="M-28-32Q-17-62 5-57Q24-59 25-43Q5-33-28-32Z"
              fill="#acb198"
            />
          </>
        ) : (
          <>
            <path
              d="M-32-28C-43-39-37-55-25-57Q-20-70-8-68C3-80 23-73 25-58Q41-52 36-35Q34-24 25-24C16-13 4-17-2-18Q-13-13-23-24Q-29-24-32-28Z"
              fill={palette.shade}
            />
            <path
              d="M-34-31Q-42-50-25-57Q-20-70-8-68C3-80 23-73 25-58Q39-51 31-41Q25-36 20-40Q10-29 3-35Q-3-25-16-31Q-25-24-34-31Z"
              fill={palette.leaf}
            />
            <path
              d="M-31-48Q-30-55-23-56Q-17-68-7-65Q4-77 15-66Q0-68 4-55Q-9-59-14-48Q-22-51-31-44Z"
              fill={palette.light}
            />
          </>
        ))}
      {bare && (
        <path
          d="M0-35Q-11-44-8-57M0-31Q6-44 8-62M-18-38Q-24-47-23-59M17-43Q24-48 29-56M6-50Q19-59 22-67M-22-47Q-28-48-31-54"
          fill="none"
          stroke="#8d806a"
          strokeWidth="2.5"
        />
      )}
    </g>
  );
}

export function RegionalBuilding({
  customRoof,
  region,
  x,
  y,
  winter = false,
  small = false,
}: {
  region: RegionId;
  x: number;
  y: number;
  customRoof?: string;
  small?: boolean;
  winter?: boolean;
}) {
  const roof =
    customRoof ??
    (region === 'bordeaux' || region === 'mosel'
      ? '#395867'
      : region === 'barossa'
        ? '#8d9a91'
        : '#b84e32');
  if (small) {
    return (
      <g transform={`translate(${x} ${y})`} aria-hidden="true">
        <ellipse cx="4" cy="8" rx="61" ry="18" fill="#52644022" />
        <path d="M-48 -32L-27 -56L46 -26V-2L-5 23L-48 0Z" fill="#fae1ab" />
        <path d="M-5 -6L46 -30V-2L-5 23Z" fill="#cea575" />
        <path d="M-27 -56L25 -77L53 -30L-2 -3Z" fill={roof} />
        <path d="M-27 -56L25 -77L53 -30L-2 -3Z" fill="#253735" opacity=".2" />
        <path
          d="M-54 -26L-27 -56L-2 -3"
          fill="none"
          stroke="#f8edca"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="-28" cy="-30" r="5" fill="#9b7749" />
        <path
          d="M-21 -56L23 -74M-11 -35L34 -55"
          stroke="#fff3ce"
          opacity=".35"
          strokeWidth="2"
        />
        <path
          d="M-38 6V-14Q-29-20-17-4V17ZM7-5L18-10V1L7 6ZM27-15L38-20V-9L27-4Z"
          fill="#58634f"
        />
        <path d="M-27 -13V11" stroke="#baa078" strokeWidth="2" />
      </g>
    );
  }
  return (
    <g transform={`translate(${x} ${y}) scale(.8)`}>
      <ellipse cx="8" cy="17" rx="96" ry="27" fill="#5863441c" />
      {region === 'mendoza' ? (
        <>
          <path d="M-81-42-8-76 83-27 8 16Z" fill="#dbc59d" />
          <path d="M-81-42V-73L8-26V16Z" fill="#cbae89" />
          <path d="M8-26 83-66V-27L8 16Z" fill="#b59475" />
          <path d="M-85-76-11-115 86-70 9-25Z" fill="#e5d3af" />
          <path
            d="M-70-73-12-101 70-68 10-39Z"
            fill={customRoof ?? '#c9b38a'}
          />
          <path
            d="M-85-76v-10L9-35v10L86-70v-10"
            fill="none"
            stroke="#e5d3af"
            strokeWidth="5"
          />
          <path
            d="M-48-17v-26q12-14 21 12V-6M30-8v-23l14-7v22"
            fill={winter ? '#ffdb78' : '#6e7b68'}
          />
        </>
      ) : region === 'rioja' ? (
        <>
          <path d="M-102-59 13 3 103-46V-89L13-41-102-103Z" fill="#d1ba95" />
          <path d="M13-41 103-89V-46L13 3Z" fill="#b99e7b" />
          <path d="M-110-105-15-138 112-94 13-34Z" fill={roof} />
          <path d="M-110-105-60-126 60-65 13-34Z" fill="#ba805b" />
          <path
            d="M-81-57v-26q10-14 20 11v26m16 8v-26q10-14 20 11v26m17 9v-26q10-14 20 11v26"
            fill={winter ? '#ffdb78' : '#827b5c'}
          />
        </>
      ) : region === 'napa' ? (
        <g strokeLinejoin="round">
          <path d="M-79-14V-72L-35-105L10-28V31Z" fill="#bf633d" />
          <path d="M10-28L87-69V-11L10 31Z" fill="#904630" />
          <path
            d="M-35-105L42-146L96-71L10-24Z"
            fill={customRoof ?? '#415550'}
          />
          <path
            d="M-23-98L43-133M-13-82L54-118M-2-66L66-102M8-50L78-86"
            stroke="#64776a"
            strokeWidth="3"
          />
          <path
            d="M-85-69L-35-105L13-24M-77-69L10-24L92-68M-76-69V-13M7-26V29"
            fill="none"
            stroke="#f9e6b6"
            strokeWidth="5"
          />
          <circle
            cx="-35"
            cy="-74"
            r="8"
            fill={winter ? '#ffdb78' : '#394d44'}
            stroke="#f4cc96"
            strokeWidth="3"
          />
          <path
            d="M-58-4V-48L-16-26V19Z"
            fill="#80412e"
            stroke="#f9e6b6"
            strokeWidth="4"
          />
          <path
            d="M-58-4L-16-26M-58-48L-16 19"
            fill="none"
            stroke="#f9e6b6"
            strokeWidth="3"
          />
          <path
            d="M24-20L39-28V-9L24-1ZM56-36L71-44V-25L56-17Z"
            fill="#f1c58f"
          />
          <path d="M-10-110V-134L4-141L19-134V-110L4-102Z" fill="#f0d6a0" />
          <path d="M-16-134L4-153L25-134L4-125Z" fill="#334943" />
          <path
            d="M-5-123L1-120V-110L-5-113ZM8-120L14-123V-113L8-110Z"
            fill="#415550"
          />
        </g>
      ) : (
        <>
          <path d="M-72-17 7 28 80-13V-72L0-117-72-76Z" fill="#fff0c6" />
          <path d="M7-33 80-72V-13L7 28Z" fill="#d9ac69" />
          <path d="M-80-79-30-116 50-71 7-31Z" fill={roof} />
          <path d="M7-31 50-71 87-77Z" fill="#596b61" opacity=".8" />
          <path d="M-30-116 0-125 87-77 50-71Z" fill={roof} />
          {region === 'mosel' && (
            <path
              d="M-80-79-31-135 50-94 7-31Z M7-31 50-94 87-77Z"
              fill={roof}
            />
          )}
          <path
            d="M-54-57-40-49V-30L-54-38Zm28 15 14 8v19l-14-8ZM24-29l15-8v19l-15 8Zm29-17 14-8v19l-14 8Z"
            fill={winter ? '#ffdb78' : '#6e8273'}
          />
          <path d="M-30 6V-23Q-18-40-5-10V20Z" fill="#7c7b5d" />
          {region === 'bordeaux' && (
            <>
              <path d="M-75-25v-64l24-14 25 14v76Z" fill="#ffe8ac" />
              <path d="M-49-72-26-87V-13L-49-18Z" fill="#daa964" />
              <path
                d="M-81-87-53-136-20-87-49-70Z"
                fill={customRoof ?? '#405d6a'}
              />
              <path
                d="M-53-136-20-87-49-70ZM-28-109 1-117 47-92 18-84Z"
                fill={winter ? '#ffdb78' : '#274554'}
              />
              <path d="M56-8v-69l22-12 21 12v58Z" fill="#d9ac69" />
              <path d="M56-8V-77L78-62V-13Z" fill="#ffdf9d" />
              <path
                d="M50-77 78-122 105-77 78-62Z"
                fill={customRoof ?? '#314c59'}
              />
              <path d="M50-77 78-122V-62Z" fill="#4c6873" />
              <path d="M-13-90v-21l12-6 12 6v31Z" fill="#ebc282" />
              <path d="M-17-110-1-120 16-110 0-100Z" fill="#fff2c2" />
              <path d="M-11-110-1-116 10-110 0-105Z" fill="#505348" />
              <path
                d="M-63-71v15m0 11v14M-38-69v15m0 11v14M67-58v15m0 9v14M88-62v15m0 8v14"
                stroke="#36534f"
                strokeWidth="6"
              />
            </>
          )}
          {region === 'burgundy' && (
            <>
              <path
                d="M-62-74-32-91-1-74-31-57Z M-26-54 4-71 34-54 4-37Z"
                fill="#c5a362"
              />
              <path
                d="M-49-75-31-84-14-74-31-64ZM-12-54 4-63 20-54 4-45Z"
                fill="#738563"
              />
              <path d="M64-49V-106l16-10 17 10v48" fill="#e2d7bc" />
              <path d="M60-108 80-135 101-108 80-96Z" fill="#a47254" />
            </>
          )}
          {region === 'tuscany' && (
            <>
              <path d="M-60-22v-85l23-13 21 13v109" fill="#efe3bf" />
              <path d="M-67-107-37-129-9-109-35-94Z" fill="#b57250" />
              <path d="M-50-86-36-78v16l-14-8" fill="#798568" />
              <path d="M30-98v-28l11-5 11 6v38" fill="#dfcbaa" />
            </>
          )}
          {region === 'mosel' && (
            <g fill="none" stroke="#7d705b" strokeWidth="4">
              <path d="M-70-68 4-26M-70-44 4-2M-53-58v60M-24-42v59M-69-65-24 9M-26-40-52-1M21-27v43M52-42v42" />
            </g>
          )}
          {region === 'barossa' && (
            <>
              <path d="M-86-25 7 26 27 13-64-40Z" fill="#87988a" />
              <path
                d="M-81-23v29M-42-3v29M0 21v29"
                stroke="#eee1c4"
                strokeWidth="4"
              />
              <path d="M-84 8 8 56 29 44-64-4Z" fill="#c1b394" />
            </>
          )}
        </>
      )}
    </g>
  );
}
