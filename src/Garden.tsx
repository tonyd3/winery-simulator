import { original, type Decor } from './grounds';
function Flowerbed({ pink }: { pink: boolean }) {
  return (
    <g>
      <path d="M-60 0L0 -33L60 0L0 33Z" fill="#ebd59f" />
      {[-2, -1, 0, 1, 2].map((i) => (
        <g key={i} transform={'translate(' + i * 11 + ' ' + i * 6 + ')'}>
          <path
            d="M-22 12L22 -12"
            stroke="#52693d"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M-23 8L22 -16"
            stroke={pink ? '#cc6767' : '#876299'}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M-22 6L19 -16"
            stroke={pink ? '#ffe0ae' : '#d7bbeb'}
            strokeWidth="3"
            strokeDasharray="3 6"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}
export function Garden({ decor: d = original }: { decor?: Decor }) {
  return (
    <g pointerEvents="none" aria-hidden="true">
      {d.garden > 0 &&
        [
          [-1, 240, 257],
          [1, 718, 258],
          [-1, 327, 487],
          [1, 626, 488],
        ].map(([flip, x, y]) => (
          <g
            key={x}
            transform={
              'translate(' + x + ' ' + y + ') scale(' + flip * 0.78 + ' .78)'
            }
          >
            <Flowerbed pink={d.garden === 2} />
          </g>
        ))}
      {d.court > 0 && (
        <g transform="translate(474 404) scale(.83)">
          <ellipse rx="56" ry="24" fill="#b49e784d" />
          <ellipse rx="49" ry="22" cy="-6" fill="#f3dca8" />
          {d.court === 1 ? (
            <>
              <ellipse
                rx="36"
                ry="16"
                cy="-6"
                fill="#71b6b1"
                stroke="#c29568"
                strokeWidth="3"
              />
              <path d="M-9-7L-4-37H4L9-7Q0-1-9-7" fill="#f6eac7" />
              <path d="M-21-36Q0-10 21-36Z" fill="#ce9c70" />
              <ellipse
                rx="21"
                ry="7"
                cy="-36"
                fill="#8fc7be"
                stroke="#fff0d0"
                strokeWidth="3"
              />
              <path
                d="M-13-37Q0-78 13-37M-17-33Q-35-28-31-9M17-33Q35-28 31-9"
                stroke="#faffed"
                strokeWidth="3"
                fill="none"
              />
            </>
          ) : (
            <>
              <path
                d="M-39-5V-37L0-57L39-37V-5L0 16Z"
                fill="#76a59b"
                stroke="#f6eacb"
                strokeWidth="3"
              />
              <path d="M-39-37L0-16L39-37L0-61Z" fill="#c2ddd2" />
              <path
                d="M-39-37L0-16L39-37M0-16V16M-20 5V-27L0-61L20-27V5"
                stroke="#fff4d9"
                strokeWidth="3"
                fill="none"
              />
              {[-31, 31].map((x) => (
                <g key={x} transform={'translate(' + x + ' 0)'}>
                  <path d="M-7-8H7L5 4H-5Z" fill="#b9643c" />
                  <circle r="10" cy="-15" fill="#507443" />
                  <circle r="3" cx="4" cy="-17" fill="#ffa042" />
                </g>
              ))}
            </>
          )}
        </g>
      )}
      {d.annex > 0 && (
        <g transform="translate(119 520) scale(.84)">
          <path d="M-56-13V-50L-20-84L59-40V-3L18 22Z" fill="#af7a44" />
          <path d="M-57-52L-14-72L24-52V20L-57-13Z" fill="#e5bc82" />
          <path d="M-61-51L-17-82L64-42L21-13Z" fill="#934432" />
          <path d="M-61-51L21-13L12-27L-52-58Z" fill="#733f30" />
          <path d="M28 9V-16Q39-40 49-29V-1Z" fill="#463728" />
          {[-42, -19, 4].map((x) => (
            <g
              key={x}
              transform={'translate(' + x + ' ' + (x * 0.45 + 10) + ')'}
            >
              <rect
                x="-10"
                y="-19"
                width="20"
                height="20"
                rx="6"
                fill="#754b30"
              />
              <ellipse cy="-18" rx="10" ry="4" fill="#c29352" />
              <path
                d="M-10-12Q0-8 10-12M-10-5Q0-1 10-5"
                stroke="#f3d090"
                strokeWidth="2"
                fill="none"
              />
            </g>
          ))}
        </g>
      )}
    </g>
  );
}
export function GatePosts({ gate = 0 }: { gate?: number }) {
  if (!gate) return null;
  return (
    <>
      {[-1, 1].map((sign) => (
        <g key={sign} transform={'scale(' + sign + ' 1)'}>
          <path
            d="M116-12Q141-15 161-32V13H116Z"
            fill={gate === 1 ? '#cbaf80' : '#283e39'}
          />
          <path
            d="M114-42H131V14H114Z"
            fill={gate === 1 ? '#f2d6a6' : '#44584b'}
          />
          <path d="M111-42L122-53L134-42Z" fill="#ac7345" />
          {gate === 2 ? (
            <path
              d="M137-34V14M149-42V14M161-48V14"
              stroke="#283e39"
              strokeWidth="3"
            />
          ) : (
            <path
              d="M114-31H131M114-19H131M114-7H131"
              stroke="#bb9761"
              strokeWidth="2"
            />
          )}
        </g>
      ))}
    </>
  );
}
