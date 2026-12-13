import { useId } from 'react';
import type { ReactNode } from 'react';
import { REGIONS } from './catalog';
import type { RegionId } from './catalog';

// Each postcard has its own geography; only the drawing primitives are shared.
function Vineyard({
  outline,
  rows,
  soil,
  vines,
  width = 5,
}: {
  outline: string;
  rows: string[];
  soil: string;
  vines: string;
  width?: number;
}) {
  const clipId = useId();
  return (
    <g>
      <defs>
        <clipPath id={clipId}>
          <path d={outline} />
        </clipPath>
      </defs>
      <path d={outline} fill={soil} />
      <g clipPath={`url(#${clipId})`} fill="none" strokeLinecap="round">
        {rows.map((d) => (
          <g key={d}>
            <path
              d={d}
              transform="translate(0 3)"
              stroke="#253f2e"
              strokeOpacity=".65"
              strokeWidth={width + 1}
            />
            <path d={d} stroke={vines} strokeWidth={width} />
            <path
              d={d}
              transform={`translate(0 ${width + 3})`}
              stroke="#f8efcf"
              strokeOpacity=".7"
              strokeWidth="2"
            />
          </g>
        ))}
      </g>
    </g>
  );
}

function Cypress({
  x,
  y,
  scale = 1,
}: {
  x: number;
  y: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 0V-45" stroke="#776947" strokeWidth="3" />
      <path
        d="M-2-61C-8-48-13-24-8-13Q0-4 8-13C13-25 8-49 2-61Q0-65-2-61Z"
        fill="#335a40"
      />
      <path d="M1-62Q9-25 1-10Q14-15 7-41Q5-55 1-62Z" fill="#183d33" />
    </g>
  );
}

function Oak({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M0 0-2-38M-1-18-20-40M-1-26 17-48"
        fill="none"
        stroke="#79694d"
        strokeWidth="5"
      />
      <path
        d="M-31-31C-47-46-29-66-16-60C-10-81 16-77 23-61C43-67 53-41 31-30C18-20-17-19-31-31Z"
        fill="#385e42"
      />
      <path d="M-34-43Q-35-64-16-60Q-10-80 12-70Q22-52 1-47Z" fill="#83974e" />
    </g>
  );
}

function Grove({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <Oak x={-22} y={0} scale={0.48} />
      <Oak x={0} y={1} scale={0.72} />
      <Oak x={24} y={2} scale={0.4} />
      <path
        d="M-50 3q3-15 16-13 9-9 19-1 10-6 18 0 12-6 16 2 16-8 24 12Z"
        fill="#34543b"
      />
    </g>
  );
}

function Windows({
  x,
  y,
  count = 3,
  color = '#657168',
}: {
  x: number;
  y: number;
  count?: number;
  color?: string;
}) {
  return (
    <g fill={color}>
      {Array.from({ length: count }, (_, i) => (
        <path key={i} d={`M${x + i * 21} ${y}h8v13h-8Z`} />
      ))}
    </g>
  );
}

// The two distant banks and the converging rows frame the château.
function Bordeaux() {
  const estate = useId();
  return (
    <>
      <defs>
        <g id={estate}>
          <path
            fill="#345444"
            d="M-24 0q-12-8-2-18-3-16 12-14 4-20 24-13 12-1 15 19 15 2 10 18L29 0Z"
          />
          <path
            fill="#678453"
            d="M-28-14q-11-14 9-20 6-21 26-14 10-1 13 13-9-7-11 6-17-4-20 10Z"
          />
          <path
            fill="#a1ad59"
            d="M-27-24q-2-8 8-10 3-16 21-15l7 3-10 2-4 6q-14 1-15 9Z"
          />
        </g>
      </defs>
      <path
        fill="#89a598"
        d="M0 147Q68 115 124 132T269 145L423 141Q485 134 524 144T640 126V244H0Z"
      />
      <path
        fill="#6a9185"
        d="M0 167Q73 153 165 154T334 146Q443 135 478 153L640 154V244H0Z"
      />
      <path fill="#dfc681" d="M0 178Q138 145 303 173L640 156V242H0Z" />
      <path
        fill="#78adb0"
        d="M640 158Q485 156 437 172T640 193V249Q279 203 398 173Q460 155 640 156Z"
      />
      <path
        fill="#f6e4b0"
        d="M530 162h80l-110 2ZM422 180l44 2h-31ZM491 198h108l-68 2ZM440 187l69 5-68-3ZM573 209h110l-76 2Z"
      />
      <path fill="#fff1c5" d="M521 167v-19l-11 19Zm2 0v-13l7 13Z" />
      <path fill="#536d68" d="M508 168h23l-4 3h-15Z" />
      <path fill="#99a653" d="M0 182Q145 135 359 208L640 226V400H0Z" />
      <path fill="#c7bc65" d="M0 198 170 168 392 209 219 231Z" />
      <path
        d="M0 188l130-13m-130 25 190-20m-190 33 205-27"
        stroke="#637d46"
        strokeWidth="4"
      />
      {[46, 70, 89, 123, 146, 173, 191, 380, 396, 421, 446, 464, 610, 627].map(
        (x, i) => (
          <use
            key={x}
            href={`#${estate}`}
            transform={`translate(${x} ${x < 200 ? 193 : 221}) scale(${0.65 + (i % 3) * 0.16})`}
          />
        ),
      )}
      <g transform="translate(190 106)">
        <path fill="#f8db9c" d="M-45 73H260V121H-45Z" />
        <path fill="#344f54" d="M-56 74-30 51H240L264 74Z" />
        <path d="M-44 76h302" stroke="#c08b51" strokeWidth="4" />
        <path fill="#bd8450" d="M44 22h10v25H44Zm107-5h9v24h-9Z" />
        <path fill="#3f6068" d="M7 62 37 30H173L201 64Z" />
        <path fill="#273f48" d="M28 57H191L197 65H25Z" />
        <path fill="#ffe3ac" d="M10 64H195V121H10Z" />
        <path fill="#d79e64" d="M10 63H195V68H10Zm0 24H195V90H10Z" />
        {[47, 66, 140, 159].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path d="M-2 50v-10l6-6 6 6v10" fill="#f8d998" />
            <path d="M-4 41l8-9 8 9" fill="#273f48" />
            <path d="M2 41H6V48H2Z" fill="#476366" />
          </g>
        ))}
        <Windows x={45} y={71} count={6} color="#3d5253" />
        <Windows x={45} y={97} count={6} color="#745642" />
        <Windows x={-37} y={85} count={2} />
        <Windows x={221} y={85} count={2} />
        <path fill="#bc8751" d="M78 121V54L104 31 134 54V121Z" />
        <path fill="#fff0c3" d="M78 121V54L104 31 129 54V121Z" />
        <path fill="#354e52" d="M71 54 104 25 137 54H130L104 34 78 54Z" />
        <path d="M76 56h55M78 87h51" stroke="#c59157" strokeWidth="3" />
        <circle cx="104" cy="47" r="4.5" fill="#b48448" />
        <path
          d="M91 121V103a13 13 0 0 1 26 0V121M99 82V66a5 5 0 0 1 10 0V82Z"
          fill="#4c4937"
        />
        <path
          d="M85 61v24m37-24v24M84 91v30m40-30v30"
          stroke="#e2b573"
          strokeWidth="4"
        />
        {[0, 174].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path fill="#ffe6ae" d="M0 31h37v90H0Z" />
            <path fill="#d7995c" d="M25 31h12v90H25Z" />
            <path
              d="M0 38h37M0 65h37M0 88h37"
              stroke="#ae7546"
              strokeWidth="2.5"
            />
            <path d="M18 2V-23" stroke="#294651" strokeWidth="2" />
            <path d="M19-22l18 4-18 3Z" fill="#a44835" />
            <path fill="#294651" d="M-7 36Q4 24 18-14Q28 17 44 36Z" />
            <path fill="#55737b" d="M-7 36Q4 24 18-14L12 36Z" />
            <path
              fill="#3d5253"
              d="M9 58V49a4 4 0 0 1 8 0v9ZM9 83V74a4 4 0 0 1 8 0v9ZM9 114V100a4 4 0 0 1 8 0v14Z"
            />
          </g>
        ))}
      </g>
      <path fill="#d1b353" d="M0 235Q306 203 640 248V400H0Z" />
      <path
        d="M0 235Q150 217 315 223L640 248"
        stroke="#616f36"
        strokeWidth="5"
        fill="none"
      />
      <path
        fill="#fae1a4"
        d="M286 222C306 248 372 230 328 264Q244 322 302 400H435Q277 317 354 271C411 237 317 243 302 222Z"
      />
      {[0, 1].map((side) => (
        <g key={side} transform={side ? 'translate(640 6) scale(-1 1)' : ''}>
          {Array.from({ length: 14 }, (_, i) => {
            const x = 263 - i * 22;
            const dx = 226 - i * 70;
            return (
              <g key={i}>
                <path
                  fill="#506c36"
                  d={`M${x} 240L${dx} 400h-48L${x - 10} 240q5-7 10 0Z`}
                />
                <path fill="#294d39" d={`M${x} 240L${dx} 400h-22Z`} />
                <path
                  d={`M${x - 12} 238L${dx - 50} 400`}
                  stroke="#abc052"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <path
                  d={`M${x - 16} 240L${dx - 60} 400`}
                  stroke="#edd981"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Cypress x={241 - i * 14} y={228 + i * 3} scale={0.56 + i * 0.1} />
          <Cypress x={350 + i * 14} y={231 + i * 3} scale={0.56 + i * 0.1} />
        </g>
      ))}
      {[10, 47, 84, 105, 132, 152, 427, 451, 488, 555, 584, 637].map((x, i) => (
        <use
          key={x}
          href={`#${estate}`}
          transform={`translate(${x} ${x < 200 ? 234 : 243}) scale(${0.52 + (i % 3) * 0.18})`}
        />
      ))}
      <Cypress x={72} y={242} scale={2.18} />
      <Cypress x={96} y={239} scale={1.54} />
      <Oak x={595} y={269} scale={1.44} />
      <Oak x={548} y={255} scale={0.86} />
    </>
  );
}

function Sky({ region }: { region: RegionId }) {
  const sky = useId();
  return (
    <>
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor={LANDSCAPES[region].sky} />
          <stop offset=".36" stopColor="#f9dba0" />
          <stop offset=".61" stopColor="#fff3c7" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill={`url(#${sky})`} />
      {region === 'bordeaux' && (
        <>
          <circle cx="446" cy="97" r="56" fill="#f9dd95" />
          <circle cx="446" cy="97" r="47" fill="#fff3bc" />
        </>
      )}
      {region === 'mosel' && <circle cx="389" cy="98" r="44" fill="#fff3bc" />}
      <path
        fill="#fff3d3"
        opacity=".86"
        d="M-12 79Q8 67 40 67Q61 32 101 54Q130 44 157 75L221 82H-12ZM401 114 518 103Q541 85 568 91Q595 63 621 76L660 56V116Z"
      />
      <path
        fill="#fff3d3"
        opacity=".68"
        d="M-8 101 160 95 203 101ZM496 52 568 43 610 50ZM83 115 216 110 248 114Z"
      />
      <g
        transform={region === 'mendoza' ? 'translate(-113 0)' : undefined}
        fill="none"
        stroke="#2b4844"
        strokeWidth="1.9"
        strokeLinecap="round"
      >
        <path d="M240 69q6-2 11 4 1-7 10-10M205 51q4-1 8 4 2-6 7-7M274 43q4 0 6 3 2-5 8-6" />
      </g>
    </>
  );
}

// A silhouette along the lower edge joins the landscape to the regional notes.
function Foreground() {
  const leaf = useId();
  return (
    <>
      <defs>
        <g id={leaf}>
          <path
            fill="#416247"
            d="M0 0C-10 4-28 0-31-13Q-28-17-21-15C-32-18-39-32-35-38Q-19-39-11-29C-14-39-7-50 0-55Q12-49 11-30Q21-39 34-36Q38-21 21-15Q28-17 31-13C27-1 11 4 0 0Z"
          />
          <path
            fill="#7f924a"
            d="M0 0Q-5-33 0-55Q12-49 11-30Q21-39 34-36Q22-24 17-14Q6-11 0 0Z"
          />
          <path
            fill="none"
            stroke="#294938"
            strokeWidth="1.5"
            strokeLinecap="round"
            d="M0 7Q-2-14 0-44M0-4Q9-17 24-26M0-6Q-9-17-25-27"
          />
        </g>
      </defs>
      <path
        fill="#2a513e"
        d="M0 298Q24 272 57 313Q77 300 110 337Q136 322 154 347Q175 338 211 351Q247 332 293 364C335 362 366 342 409 332Q437 315 466 330Q494 289 532 316Q554 290 567 297Q583 260 618 283Q626 255 640 244V400H0Z"
      />
      <path
        fill="var(--forest)"
        d="M0 304Q36 293 48 322Q76 307 88 340Q120 332 133 355Q164 343 185 360Q216 353 242 367Q300 354 326 368L442 348Q464 324 478 340Q493 314 512 313Q544 295 553 324Q565 293 605 307Q626 276 640 301V401H0Z"
      />
      {[
        [10, 320, -42, 1.7],
        [33, 319, 23, 1.2],
        [82, 331, -28, 0.7],
        [105, 357, 27, 0.54],
        [12, 363, 64, 1.3],
        [617, 290, -17, 1.65],
        [588, 298, -68, 1.2],
        [523, 335, -48, 0.86],
        [561, 343, 45, 0.75],
        [626, 339, 12, 1.15],
        [482, 361, -45, 0.41],
        [154, 376, 51, 0.44],
      ].map(([x, y, a, s]) => (
        <use
          key={x}
          href={`#${leaf}`}
          transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}
        />
      ))}
      {[
        [57, 343, 0.76],
        [587, 315, 1],
      ].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path
            d="M-3 6Q3-24 27-30"
            stroke="#c09a51"
            strokeWidth="3"
            fill="none"
          />
          {[
            [-13, 0],
            [1, 0],
            [16, 0],
            [-6, 12],
            [10, 13],
            [-1, 25],
            [11, 28],
            [5, 40],
          ].map(([cx, cy], i) => (
            <g key={cx}>
              <circle
                cx={cx}
                cy={cy}
                r="8"
                fill={i % 2 ? '#4c3647' : '#673e4d'}
              />
              <circle cx={cx - 2} cy={cy - 3} r="3" fill="#a4666a" />
            </g>
          ))}
        </g>
      ))}
    </>
  );
}

const LANDSCAPES: Record<
  RegionId,
  { sky: string; description: string; art: ReactNode }
> = {
  bordeaux: {
    sky: '#72b1bd',
    description:
      'A slate-roofed château, formal vineyard rows, and a broad estuary beneath an Atlantic sky.',
    art: <Bordeaux />,
  },
  burgundy: {
    sky: '#c4a38e',
    description:
      'Small walled vineyard parcels on limestone slopes, with a stone village and tiled church tower.',
    art: (
      <>
        <circle cx="391" cy="81" r="34" fill="#fff1be" />
        <path d="M0 175Q179 71 378 155T640 137V400H0Z" fill="#78886b" />
        <path
          d="M0 196Q92 139 184 144L347 186Q480 193 571 157L640 143V250H0Z"
          fill="#455f4c"
        />
        <Grove x={90} y={190} scale={0.76} />
        <path d="M0 219 173 146 351 204 640 162V400H0Z" fill="#c2bd94" />
        <Vineyard
          outline="M0 224 170 157 233 181 62 294 0 279Z"
          soil="#b2b98b"
          vines="#608145"
          rows={Array.from(
            { length: 9 },
            (_, i) => `M${-25 + i * 31} 172l55 143`,
          )}
        />
        <Vineyard
          outline="M81 299 248 190 369 234 253 345Z"
          soil="#c9bf87"
          vines="#748338"
          rows={Array.from(
            { length: 10 },
            (_, i) => `M${74 + i * 27} 200l98 163`,
          )}
        />
        <Vineyard
          outline="M388 236 640 177V306L488 333Z"
          soil="#b4b584"
          vines="#506b3a"
          rows={Array.from(
            { length: 11 },
            (_, i) => `M${340 + i * 29} 202l97 168`,
          )}
        />
        <Vineyard
          outline="M0 301 69 315 240 364 354 400H0Z"
          soil="#8e9e70"
          vines="#526f4d"
          rows={Array.from(
            { length: 7 },
            (_, i) => `M-20 ${297 + i * 22}l355 103`,
          )}
          width={7}
        />
        <Vineyard
          outline="M276 358 383 254 640 355V400H369Z"
          soil="#aea775"
          vines="#777b49"
          rows={Array.from(
            { length: 12 },
            (_, i) => `M${238 + i * 34} 259l81 163`,
          )}
          width={6}
        />
        <path
          d="M0 290 259 357 380 244 640 337M66 304 243 183"
          fill="none"
          stroke="#e5ddc4"
          strokeWidth="8"
        />
        <path
          d="M0 295 258 362 380 249 640 342M70 308 247 187"
          fill="none"
          stroke="#a59d81"
          strokeWidth="2"
        />
        <Grove x={536} y={195} scale={0.95} />
        <g transform="translate(377 150)">
          <path
            d="M0 19H54V57H0ZM49 29H99V65H49ZM106 19H142V56H106Z"
            fill="#eee3c9"
          />
          <path
            d="M-7 19 25-3 61 19ZM44 29 73 7 106 29ZM101 19l23-22 24 22Z"
            fill="#ae5637"
          />
          <path d="M74-27H95V56H74Z" fill="#ded3b7" />
          <path
            d="M74-27H83V56H74ZM0 19H54V25H0ZM106 19H142V25H106Z"
            fill="#cfad80"
          />
          <path d="m70-27 14-34 15 34Z" fill="#435556" />
          <path d="M80 61V39q5-11 10 0V61M57 60V40h9v20" fill="#625742" />
          <circle
            cx="85"
            cy="13"
            r="6"
            fill="#fff0cd"
            stroke="#8e7951"
            strokeWidth="2"
          />
          <Windows x={10} y={32} count={2} />
          <Windows x={81} y={-13} count={1} />
          <Windows x={116} y={32} count={1} />
        </g>
        <Grove x={355} y={217} scale={0.85} />
        <Oak x={454} y={310} scale={0.88} />
        <Oak x={472} y={316} scale={0.55} />
      </>
    ),
  },
  napa: {
    sky: '#de945e',
    description:
      'A wide sunlit valley between wooded ridges, an oak tree, and a timber winery beside straight vineyard rows.',
    art: (
      <>
        <circle cx="399" cy="69" r="34" fill="#fff1ca" />
        <path
          d="M0 110Q96 74 183 168L284 222 383 166Q530 47 640 88V400H0Z"
          fill="#889679"
        />
        <path
          d="M0 163Q107 115 210 221L296 250 411 211Q537 128 640 152V400H0Z"
          fill="#48664f"
        />
        <path
          d="M0 232Q115 179 231 241L289 255 395 231Q524 191 640 240V400H0Z"
          fill="#c6b783"
        />
        <path
          d="M0 201Q108 175 225 231Q133 221 0 226ZM391 203Q510 160 640 185V195Q506 180 391 214Z"
          fill="#e4e4d5"
          opacity=".7"
        />
        <Vineyard
          outline="M0 297 283 247 299 400H0Z"
          soil="#a5ac73"
          vines="#566f48"
          rows={Array.from(
            { length: 12 },
            (_, i) => `M${-170 + i * 45} 420  ${209 + i * 7} 240`,
          )}
          width={7}
        />
        <Vineyard
          outline="M317 250 640 284V400H328Z"
          soil="#b8b37d"
          vines="#71804c"
          rows={Array.from(
            { length: 13 },
            (_, i) => `M${315 + i * 12} 239  ${344 + i * 42} 418`,
          )}
          width={7}
        />
        <path d="M296 246 306 246 330 400H303Z" fill="#eee1b9" />
        <Grove x={45} y={248} />
        <Grove x={207} y={245} scale={0.55} />
        <Grove x={375} y={241} scale={0.6} />
        <Grove x={543} y={257} scale={1.25} />
        <g transform="translate(401 214)">
          <path d="M0 0H117V60H0Z" fill="#a55138" />
          <path d="m-9 0 42-31h61l33 31Z" fill="#354c46" />
          <path
            d="M22 1 59-35 98 1Z"
            fill="#b66342"
            stroke="#f2ce95"
            strokeWidth="4"
          />
          <path d="M47-23V-52H71V-23L59-34Z" fill="#f2ce95" />
          <path d="M43-52 59-68 75-52ZM53-48H65V-40H53Z" fill="#354c46" />
          <path d="M0 2H117" stroke="#f2ce95" strokeWidth="4" />
          <circle cx="59" cy="-10" r="6" fill="#354c46" />
          <path
            d="M12 4V55M24 4V55M92 4V55M104 4V55"
            stroke="#c18a65"
            strokeWidth="3"
          />
          <path
            d="M43 25H77V60H43Z"
            fill="#423d31"
            stroke="#f5d8a6"
            strokeWidth="4"
          />
          <path d="m45 27 30 30M75 27 45 57" stroke="#bf9670" strokeWidth="3" />
          <Windows x={14} y={16} count={1} color="#dacbac" />
          <Windows x={93} y={16} count={1} color="#dacbac" />
        </g>
        <Oak x={124} y={286} scale={1.62} />
        <Oak x={164} y={279} scale={0.62} />
      </>
    ),
  },
  mosel: {
    sky: '#679db7',
    description:
      'A broad blue river bends between steep slate vineyard terraces, a hilltop castle, and a riverside village.',
    art: (
      <>
        <path
          d="M0 127Q128 57 254 167L345 214 427 169Q544 72 640 106V400H0Z"
          fill="#99afa5"
        />
        <path
          d="M0 159 156 119 303 230 356 235 491 140 640 167V400H0Z"
          fill="#708d7c"
        />
        <path
          d="M0 318Q160 225 289 231Q416 201 506 246T467 344Q375 377 355 400H0Z"
          fill="#c4ccb1"
        />
        <path
          d="M307 224C476 190 613 252 494 306C437 332 278 319 287 354C291 371 370 380 424 400H139C121 340 215 304 370 299C530 294 536 226 307 231Z"
          fill="#4e94a7"
        />
        <path
          d="M350 228C510 215 555 265 459 288M328 328Q210 343 289 377"
          fill="none"
          stroke="#d0e3db"
          strokeWidth="3"
        />
        <Vineyard
          outline="M0 180 152 139 282 230 0 314Z"
          soil="#94a67a"
          vines="#224f3e"
          rows={Array.from(
            { length: 9 },
            (_, i) =>
              `M-15 ${170 + i * 19}Q123 ${129 + i * 16} 290 ${213 + i * 11}`,
          )}
          width={5}
        />
        <Vineyard
          outline="M482 158 640 183V400H452Q579 323 571 258Z"
          soil="#91a47c"
          vines="#526f58"
          rows={Array.from(
            { length: 10 },
            (_, i) =>
              `M${477 + i * 18} 151Q${600 + i * 11} 280 ${438 + i * 24} 424`,
          )}
          width={5}
        />
        <path
          d="M0 330Q91 286 193 274L219 286Q111 320 68 400H0Z"
          fill="#667f68"
        />
        <Grove x={113} y={132} scale={0.65} />
        <Grove x={203} y={155} scale={0.68} />
        <g transform="translate(124 116)">
          <path d="M0 0H20V-36H37V0H55V-20H69V13H0Z" fill="#d1b181" />
          <path
            d="M14 2V-7H54V2M28-35V12M62-18V11"
            fill="none"
            stroke="#997952"
            strokeWidth="6"
          />
          <path d="M16-36 29-56 42-36ZM51-20 62-40 73-20Z" fill="#4a6465" />
          <path d="M26-23h5v9h-5ZM59-12h5v7h-5ZM25 12V0h7v12" fill="#465851" />
        </g>
        <Grove x={287} y={280} scale={0.92} />
        <Grove x={394} y={254} scale={0.48} />
        <path
          d="M183 352h33l6-5h-46ZM195 345v-29l-14 29Zm4-23v23h17Z"
          fill="#fff0ca"
        />
        <g transform="translate(310 267)">
          {[0, 28, 57, 85].map((x, i) => (
            <g key={x} transform={`translate(${x} ${(i % 2) * 5})`}>
              <path d="M0 0H24V31H0Z" fill={i % 2 ? '#ddd8bc' : '#f4e9cd'} />
              <path
                d="m-3 0 15-22L27 0Z"
                fill={i % 2 ? '#a75139' : '#3b535c'}
              />
              <path d="M4 10h4v6H4ZM16 10h4v6h-4ZM5 23h4v8H5Z" fill="#344746" />
              <path
                d="M3 6H21M3 19H21M12 1V31"
                stroke="#8c8470"
                strokeWidth="2"
              />
            </g>
          ))}
          <path d="M119-20H136V27H119Z" fill="#e7ddc3" />
          <path d="m116-20 12-34 12 34Z" fill="#4d626c" />
          <path d="M125-14h6v11h-6Z" fill="#535a42" />
        </g>
      </>
    ),
  },
  tuscany: {
    sky: '#eba361',
    description:
      'Golden rolling hills, a terracotta-roofed villa, and a winding lane lined with tall cypresses.',
    art: (
      <>
        <circle cx="471" cy="79" r="37" fill="#fff0c9" />
        <path
          d="M0 167Q124 108 254 181T496 156T640 166V400H0Z"
          fill="#b1a356"
        />
        <Cypress x={116} y={165} scale={0.55} />
        <Cypress x={126} y={167} scale={0.48} />
        <Cypress x={143} y={171} scale={0.6} />
        <path d="M0 234Q152 111 356 210T640 217V400H0Z" fill="#e1b960" />
        <Vineyard
          outline="M405 206Q484 202 598 137L675 210 535 260Z"
          soil="#b0a343"
          vines="#687533"
          rows={Array.from(
            { length: 9 },
            (_, i) =>
              `M390 ${202 + i * 6}Q501 ${211 + i * 8} 658 ${104 + i * 11}`,
          )}
          width={3}
        />
        <path d="M0 292Q167 216 335 266T640 249V400H0Z" fill="#869349" />
        <path d="M0 339Q196 232 383 345T640 313V400H0Z" fill="#b4b77a" />
        <Vineyard
          outline="M0 278Q109 224 252 255L365 400H0Z"
          soil="#9ea86d"
          vines="#677e49"
          rows={Array.from(
            { length: 10 },
            (_, i) =>
              `M${-160 + i * 50} 414Q${30 + i * 27} 307 ${76 + i * 19} 242`,
          )}
          width={7}
        />
        <path
          d="M640 387C379 382 497 298 367 275C248 253 277 232 337 219"
          fill="none"
          stroke="#f0dfb1"
          strokeWidth="17"
        />
        <Grove x={428} y={228} scale={1.08} />
        <Cypress x={416} y={220} scale={1.35} />
        <Cypress x={433} y={223} scale={1.1} />
        <g transform="translate(297 162)">
          <path d="M0 24H107V67H0Z" fill="#f2ddb5" />
          <path d="m-9 24 35-27 89 27Z" fill="#be5331" />
          <path d="M66-17H94V67H66Z" fill="#e3cba0" />
          <path d="m61-17 19-17 20 17Z" fill="#a46145" />
          <path
            d="M0 24H66V29H0ZM66-17H73V67H66ZM66-17H94V-11H66Z"
            fill="#cd9b5a"
          />
          <path d="M3 67h100M65 21h30" stroke="#b57946" strokeWidth="4" />
          <path d="M76 55V37h8v18M108 68V48h22v20" fill="#576043" />
          <path d="M34 46a10 10 0 0 1 20 0v21H34Z" fill="#77744f" />
          <Windows x={10} y={35} count={1} />
          <Windows x={76} y={0} count={1} />
        </g>
        <Grove x={289} y={229} scale={0.63} />
        {[
          [272, 230, 0.72],
          [250, 252, 0.8],
          [294, 283, 0.9],
          [359, 298, 1],
          [415, 324, 1.1],
          [430, 371, 1.2],
          [488, 391, 1.3],
        ].map(([x, y, scale]) => (
          <Cypress key={x} x={x} y={y} scale={scale} />
        ))}
      </>
    ),
  },
  rioja: {
    sky: '#e38e69',
    description:
      'A rugged limestone ridge above red-earth vineyards and a sandstone hill village with a square bell tower.',
    art: (
      <>
        <circle cx="121" cy="92" r="30" fill="#fff2c8" />
        <path
          d="M0 173 62 136 128 146 189 102 234 115 295 79 362 111 415 106 470 138 536 111 640 152V400H0Z"
          fill="#816e66"
        />
        <path
          d="m0 174 128-22 75-32 36 17 57-39 29 28 48-4 56 40 69-18 142 26v73H0Z"
          fill="#dfb48c"
        />
        <path
          d="M0 207 124 175 170 181 209 150 252 173 302 121 290 165 343 154 408 195 480 167 545 174 580 158 640 176V227H0Z"
          fill="#b87e61"
        />
        <path
          d="M0 220 94 201 175 179 253 209 318 188 371 208 515 189 640 199V250H0Z"
          fill="#7e7d47"
        />
        <path d="M0 235Q122 174 287 225T640 204V400H0Z" fill="#c4946e" />
        <path d="M0 307Q159 211 318 290T640 268V400H0Z" fill="#ad553d" />
        <Vineyard
          outline="M0 264 152 222 296 269 73 400H0Z"
          soil="#c2926d"
          vines="#777d4e"
          rows={Array.from(
            { length: 12 },
            (_, i) => `M${-190 + i * 41} 411  ${73 + i * 22} 218`,
          )}
          width={6}
        />
        <Vineyard
          outline="M330 284 640 242V400H152Z"
          soil="#b8885c"
          vines="#626e44"
          rows={Array.from(
            { length: 11 },
            (_, i) => `M${196 + i * 41} 416  ${354 + i * 24} 249`,
          )}
          width={7}
        />
        <path
          d="M99 400 321 275 640 229"
          fill="none"
          stroke="#e1bd91"
          strokeWidth="9"
        />
        <Grove x={330} y={244} scale={0.8} />
        <Grove x={508} y={237} scale={1.25} />
        <g transform="translate(370 184)">
          <path d="M-17 46 40 11 141 38 157 71H-36Z" fill="#a18b60" />
          <path
            d="M0 6H46V50H0ZM41 14H91V55H41ZM89 1H132V48H89Z"
            fill="#dec29b"
          />
          <path
            d="m-6 6 26-21L52 6ZM37 14 61-9 97 14ZM83 1l28-20 28 20Z"
            fill="#995d49"
          />
          <path d="M53-45H79V48H53Z" fill="#e6cda4" />
          <path
            d="M52-45H62V50H52ZM0 6H46V13H0ZM89 1H132V9H89Z"
            fill="#b88758"
          />
          <path
            d="M49-45H83V-51H49ZM53-51 66-72 80-51ZM48-12H84V-7H48Z"
            fill="#834532"
          />
          <path d="M61-31a5 5 0 0 1 10 0v12H61Z" fill="#7d7058" />
          <path
            d="M59 53V35a7 7 0 0 1 14 0V53ZM20 51V40h9v11M108 51V36h9v15"
            fill="#654339"
          />
          <circle
            cx="66"
            cy="10"
            r="8"
            fill="#fff0cd"
            stroke="#926442"
            strokeWidth="2"
          />
          <Windows x={11} y={21} count={2} color="#857653" />
          <Windows x={99} y={17} count={2} color="#857653" />
        </g>
      </>
    ),
  },
  mendoza: {
    sky: '#7eafcb',
    description:
      'Snow-covered Andean peaks above an arid foothill plain, irrigated vines, poplars, and an adobe winery.',
    art: (
      <>
        <circle cx="512" cy="69" r="27" fill="#fff1c9" />
        <path
          d="M0 202 88 96 160 156 267 33 337 126 402 64 474 157 543 105 640 186V400H0Z"
          fill="#537584"
        />
        <path
          d="m0 203 88-107 18 77 54-17 107-123 4 88 66 5 65-62 10 106 62-13 69-52 97 81v51H0Z"
          fill="#77999e"
        />
        <path
          d="M63 181 88 96 33 183 68 154ZM134 195 258 51 223 126 187 145 196 127ZM272 71 340 154 292 133 317 176 248 146ZM347 153 402 64 361 159ZM421 159 511 147 558 189Z"
          fill="#436370"
        />
        <path
          d="m209 100 58-67 51 69-35-15-17 19-14-28-21 27ZM370 109l32-45 39 50-30-14-13 14-10-14ZM67 122l21-26 27 32-28-8-9 13Z"
          fill="#f6f3e5"
        />
        <path
          d="M0 237 89 209 161 224 234 187 311 231 380 208 472 234 561 205 640 237V400H0Z"
          fill="#b5896e"
        />
        <path
          d="M0 264 98 229 169 248 235 188 222 220 297 247 350 237 449 251 559 205 526 253 640 231V285H0Z"
          fill="#906e58"
        />
        <path
          d="M0 273 152 248 372 262 511 247 640 271V400H0Z"
          fill="#d0b58b"
        />
        <Vineyard
          outline="M0 286 291 269 250 400H0Z"
          soil="#a2a279"
          vines="#5e7959"
          rows={Array.from(
            { length: 13 },
            (_, i) => `M${-180 + i * 41} 411  ${87 + i * 19} 264`,
          )}
          width={7}
        />
        <Vineyard
          outline="M334 272 640 291V400H309Z"
          soil="#b3ac7d"
          vines="#5a7351"
          rows={Array.from(
            { length: 12 },
            (_, i) => `M${327 + i * 15} 266  ${317 + i * 46} 417`,
          )}
          width={7}
        />
        <path d="M304 268 280 400" stroke="#e5d6b6" strokeWidth="19" />
        <path d="M304 268 280 400" stroke="#83abad" strokeWidth="7" />
        <g transform="translate(355 234)">
          <path d="M0 0H126V42H0Z" fill="#fab778" />
          <path d="M-5-4H131V5H-5Z" fill="#a3553d" />
          <path
            d="M0 6H126V11H0ZM35 6H40V42H35ZM83 6H88V42H83Z"
            fill="#ca7849"
          />
          <path
            d="M3 7H31M7 7V14M19 7V14M30 7V14M93 7V14M104 7V14M116 7V14"
            stroke="#694839"
            strokeWidth="4"
          />
          <path d="M13-5V-17H48V-5" fill="#c49a77" />
          <path d="M49 23a13 13 0 0 1 26 0v19H49Z" fill="#796a54" />
          <Windows x={12} y={14} count={1} color="#826f51" />
          <Windows x={99} y={14} count={1} color="#826f51" />
        </g>
        {[135, 160, 185, 205, 225, 502, 528, 552].map((x, i) => (
          <Cypress key={x} x={x} y={270} scale={0.8 + (i % 3) * 0.14} />
        ))}
      </>
    ),
  },
  barossa: {
    sky: '#eda451',
    description:
      'Dry golden country, rusty vineyard soil, an old stone farmhouse, and a spreading gum tree beneath a hot sun.',
    art: (
      <>
        <circle cx="478" cy="82" r="43" fill="#fff0c8" />
        <path d="M0 208Q113 152 256 185T640 165V400H0Z" fill="#c99746" />
        <path d="M0 258Q201 182 381 241T640 224V400H0Z" fill="#edc572" />
        <path
          d="M26 250Q179 217 354 249L291 269ZM496 244 640 208V245Z"
          fill="#b18a42"
        />
        <Grove x={314} y={245} scale={0.57} />
        <Grove x={522} y={251} scale={0.86} />
        <Grove x={571} y={257} scale={0.64} />
        <path d="M0 306Q170 253 354 290T640 278V400H0Z" fill="#bd8e5b" />
        <Vineyard
          outline="M0 316 303 270 411 400H0Z"
          soil="#b98c5d"
          vines="#69784b"
          rows={Array.from(
            { length: 12 },
            (_, i) =>
              `M${-163 + i * 51} 418Q${110 + i * 21} 326 ${159 + i * 15} 277`,
          )}
          width={9}
        />
        <path
          d="M426 265Q329 314 640 372"
          fill="none"
          stroke="#efd29a"
          strokeWidth="17"
        />
        <g transform="translate(367 221)">
          <path d="M0 0H127V54H0Z" fill="#e5c89e" />
          <path d="m-10 0 37-29h71l39 29Z" fill="#736856" />
          <path
            d="M7-3 39-28M31-3 55-28M55-3 67-28M78-3 79-28M100-3 91-28M120-3 100-26"
            stroke="#a89678"
            strokeWidth="3"
          />
          <path d="M18-14V-41H31V-23" fill="#ccb08a" />
          <path d="M45 24H64V54H45Z" fill="#776f50" />
          <Windows x={14} y={17} count={1} color="#7b8365" />
          <Windows x={88} y={17} count={2} color="#7b8365" />
          <path d="M0 28H127V40H0Z" fill="#ac7d51" />
          <path d="M-10 28H137L123 16H3Z" fill="#ac4f32" />
          <path
            d="M12 46V34H24V46ZM84 46V34H96V46ZM105 46V34H117V46Z"
            fill="#52593f"
          />
          <path
            d="M-2 28V58M35 28V58M73 28V58M130 28V58"
            stroke="#805431"
            strokeWidth="3"
          />
        </g>
        <g transform="translate(144 290)">
          <path
            d="M0 0Q14-48 0-102M8-45-33-81M8-63 48-109M4-80-21-127"
            fill="none"
            stroke="#e1d4ac"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M-54-78Q-80-99-46-115Q-34-129-10-114Q17-101-5-81Q-30-68-54-78Z"
            fill="#506843"
          />
          <path
            d="M-35-118Q-53-139-24-149Q-6-164 14-146Q42-150 43-128Q28-103 2-117Z"
            fill="#687f4d"
          />
          <path
            d="M23-99Q7-124 33-135Q51-151 73-131Q99-134 99-114Q94-91 70-98Q45-83 23-99Z"
            fill="#345d48"
          />
          <path
            d="M-61-95q-6-13 14-20 12-16 33-2l-24 4-7 14ZM-34-119q-23-23 9-30 15-15 37 1l-19 1-8 12ZM31-134q21-19 40 1 19-4 26 8l-26-1-20 10Z"
            fill="#9ca459"
          />
          <path
            d="M-17-104Q4-95 10-72M40-118 22-100"
            fill="none"
            stroke="#d9cea6"
            strokeWidth="4"
          />
        </g>
        <path
          d="m524 325 3-13 6 13m23 13 5-17 4 17m32-33 3-12 4 12"
          fill="none"
          stroke="#9e955f"
          strokeWidth="3"
        />
      </>
    ),
  },
};

export function RegionLandscape({
  region,
  poster = false,
}: {
  region: RegionId;
  poster?: boolean;
}) {
  const landscape = LANDSCAPES[region];
  return (
    <svg
      className="region-landscape"
      viewBox="0 0 640 400"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`${REGIONS[region].name}: ${landscape.description}`}
    >
      <Sky region={region} />
      {landscape.art}
      {poster && <Foreground />}
    </svg>
  );
}
