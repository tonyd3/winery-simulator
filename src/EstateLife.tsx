import { roofInks } from './grounds';
import { calendar, getEstate, estatePlots } from './game';
import type { GameState } from './game';
import { hospitalityForecast } from './investments';
import { RegionalBuilding } from './EstateScenery';

function Person({
  x,
  y,
  coat,
  hat = false,
}: {
  x: number;
  y: number;
  coat: string;
  hat?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="10" ry="3" cx="5" fill="#35433042" />
      <path
        d="M-3 0L0-12L4-1"
        fill="none"
        stroke="#344537"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M-6-9Q-7-23 0-23Q6-23 6-9Z" fill={coat} />
      <circle cy="-25" r="4.7" fill="#be8051" />
      <path d="M-5-24Q-6-33 4-29L5-26Z" fill="#603f35" />
      {hat && <path d="M-9-25L-5-28L-4-32H4L5-28L10-25Z" fill="#f8d795" />}
    </g>
  );
}
export function PickingCrew() {
  return (
    <g pointerEvents="none" aria-hidden="true">
      <Person x={-74} y={16} coat="#b85537" hat />
      <Person x={57} y={39} coat="#416682" hat />
      <path
        d="M-68 5L-47 11V23L-68 17Z"
        fill="#a87536"
        stroke="#ebc886"
        strokeWidth="2"
      />
      <path d="M-65 3l6-2 9 6" stroke="#633c53" strokeWidth="6" />
    </g>
  );
}
function Lodge({
  roof,
  x,
  y,
  winter,
  scale = 1,
}: {
  roof: string;
  x: number;
  y: number;
  winter: boolean;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cy="6" rx="53" ry="13" fill="#2946312b" />
      <path d="M-45-39V-1L4 17L44 0V-42Z" fill="#f4d798" />
      <path d="M4 17L44 0V-42L4-27Z" fill="#bb865d" />
      <path d="M-50-38L-22-68L51-42L4-21Z" fill={roof} />
      <path d="M-22-68L24-80L51-42L4-21Z" fill="#243c4099" />
      <path
        d="M-49-38L4-21L49-41"
        stroke="#fff0c9"
        strokeWidth="4"
        fill="none"
      />
      <path d="M-29 5V-12Q-23-25-16-9V10Z" fill="#815741" />
      <path
        d="M-40-25l6 2v13l-6-2ZM-11-15l6 2V0l-6-2ZM12-13l7-3v14l-7 3ZM27-20l7-3v14l-7 3Z"
        fill={winter ? '#ffe575' : '#47625c'}
      />
    </g>
  );
}
export function Manor({ state }: { state: GameState }) {
  const estate = getEstate(state);
  const winter = calendar(state.week).season === 'Winter';
  const level =
    Number(
      estatePlots(state).some((p) => p.expansions) ||
        state.cellar.tanks.length > 2,
    ) +
    Number(
      state.upgrades.length >= 2 ||
        estate.districts > 1 ||
        estatePlots(state).filter((p) => p.owned).length >= 5,
    );
  const custom = roofInks[estate.decor?.roof ?? 0];
  const roof =
    custom ??
    (['bordeaux', 'mosel', 'napa'].includes(estate.region)
      ? '#40586a'
      : '#ad5536');
  return (
    <g data-manor={level}>
      {level > 0 && <Lodge x={416} y={102} roof={roof} winter={winter} />}
      {level > 1 && <Lodge x={540} y={100} roof={roof} winter={winter} />}
      <g transform={`translate(475 129) scale(${[0.78, 0.9, 1][level]})`}>
        <RegionalBuilding
          customRoof={custom}
          region={estate.region}
          x={0}
          y={0}
          winter={winter}
        />
        {winter && (
          <ellipse
            cy="-23"
            rx="62"
            ry="26"
            fill="#ffd466"
            opacity=".16"
            pointerEvents="none"
          />
        )}
      </g>
    </g>
  );
}
export function VisitorGrounds({ state }: { state: GameState }) {
  const { visitors, rooms } = hospitalityForecast(state);
  const winter = calendar(state.week).season === 'Winter';
  return (
    <g pointerEvents="none" aria-hidden="true">
      {state.upgrades.includes('visitorCenter') && (
        <Lodge x={337} y={555} roof="#7d5941" scale={0.76} winter={winter} />
      )}
      {state.upgrades.includes('tastingRoom') && (
        <Lodge x={266} y={537} roof="#bb633a" scale={0.64} winter={winter} />
      )}
      {state.upgrades.includes('restaurant') && (
        <Lodge x={634} y={538} roof="#904335" scale={0.8} winter={winter} />
      )}
      {state.upgrades.includes('guesthouse') && (
        <Lodge x={842} y={574} roof="#40586a" winter={winter} />
      )}
      {rooms > 0 && <Person x={801} y={584} coat="#c67749" />}
      {visitors > 0 && (
        <>
          <Person x={322} y={581} coat="#7f4652" />
          <Person x={310} y={586} coat="#37584f" hat />
          {visitors > 24 && <Person x={363} y={574} coat="#956448" />}
        </>
      )}
    </g>
  );
}
