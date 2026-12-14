import { Garden, GatePosts } from './Garden';
import { PickingCrew, Manor, VisitorGrounds } from './EstateLife';
import {
  EstateTerrain,
  EstateLanes,
  EstateTree,
  RegionalBuilding,
  SEASON_PALETTES,
} from './EstateScenery';
import { CrestDrawing } from './HouseCrest';
import { DEFAULT_HOUSE } from './houseIdentity';
import { districtForPlot, plotId } from './estates';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Grape, Minus, Plus, Maximize2 } from 'lucide-react';
import {
  REGIONS,
  weather,
  getVariety,
  getLand,
  getEstate,
  calendar,
  readyToHarvest,
} from './game';
import type { GameState, Plot } from './game';

// The field and its low bank share the same softly rounded corners.
const PARCEL =
  'M-111 -9L-17 -63Q0 -73 17 -63L111 -9Q127 0 111 9L17 63Q0 73 -17 63L-111 9Q-127 0 -111 -9Z';

function VineRows({
  plot,
  season,
  grapeColor,
  harvested,
}: {
  plot: Plot;
  season: string;
  grapeColor?: string;
  harvested: boolean;
}) {
  if (!plot.owned) {
    return (
      <g fill="none" strokeLinecap="round">
        <path
          d="M-83 7q21 -18 45 -26t49 -20M-38 31q30 -9 53 -23t61 -20M16 38q28 -10 41 -20"
          stroke="#657c49"
          strokeWidth="7"
          opacity=".11"
        />
        <path
          d="M-55 3l-3-5m3 5 4-7m71 27 4-6m32-24-4-6m4 6 3-7"
          stroke="#7f905c"
          strokeWidth="2.5"
        />
      </g>
    );
  }

  const autumn = season === 'Autumn';
  const dormant = season === 'Winter';
  const [shade, leaf, light] = autumn
    ? ['#99613d', '#c88a40', '#efbe61']
    : plot.growth < 30
      ? ['#68804e', '#92ab5e', '#bdce7c']
      : ['#325c43', '#547d45', '#95af55'];
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[-44, -22, 0, 22, 44].map((offset) => (
        <g
          key={offset}
          transform={`translate(${-offset * 0.87} ${offset / 2})`}
        >
          <path
            d="M-46 -26L46 27"
            stroke="#876238"
            strokeWidth="7"
            opacity=".22"
          />
          {plot.variety && (
            <>
              <path
                d="M-46 -27v-15m46 42v-15m46 42v-15"
                stroke="#816444"
                strokeWidth="3"
              />
              {dormant ? (
                <path d="M-46 -37L46 16" stroke="#967c5b" strokeWidth="2.5" />
              ) : (
                <>
                  <path
                    d="M-45 -36Q-3 -14 46 16"
                    stroke={shade}
                    strokeWidth="15"
                  />
                  <path
                    d="M-46 -34Q-55 -42-45 -46Q-39 -49-32 -42Q-24 -43-21 -36Q-9 -36-5 -26Q6 -26 10 -17Q21 -17 25 -9Q35 -9 38 0Q50 0 52 10Q55 17 46 19L-46 -31Z"
                    fill={leaf}
                  />
                  <path
                    d="M-47 -41Q-42 -46-34 -39M-26 -36Q-18 -31-14 -31M-5 -23Q2 -23 6 -18M16 -13Q21 -12 25 -6M36 2Q43 2 46 7"
                    stroke={light}
                    strokeWidth="4"
                  />
                  {!harvested && plot.growth > 50 && (
                    <path
                      d="M-33 -25l4 1m-3 3v.5M-7 -10l4 1m-3 3v.5M23 7l4 1m-3 3v.5"
                      stroke={grapeColor}
                      strokeWidth="5"
                    />
                  )}
                </>
              )}
            </>
          )}
        </g>
      ))}
    </g>
  );
}

export default function EstateMap({
  state,
  selected,
  onSelect,
  onCellar,
  preview = false,
}: {
  preview?: boolean;
  state: GameState;
  selected: number;
  onSelect: (id: number) => void;
  onCellar: () => void;
}) {
  const [zoom, setZoom] = useState(1);
  const date = calendar(state.week);
  const palette = SEASON_PALETTES[date.season];
  const estate = getEstate(state),
    district = districtForPlot(selected);
  const sky = weather(state.week, estate.region);
  const treeKind =
    estate.region === 'tuscany'
      ? 'cypress'
      : estate.region === 'barossa'
        ? 'gum'
        : estate.region === 'mendoza' || estate.region === 'mosel'
          ? 'poplar'
          : estate.region === 'rioja'
            ? 'olive'
            : 'oak';
  return (
    <div
      className="estate-map"
      data-region={estate.region}
      data-season={date.season}
      style={{ background: REGIONS[estate.region].sky }}
    >
      <svg
        className="world"
        viewBox="0 0 1000 660"
        aria-label="Interactive estate map. Select a vineyard parcel to manage it."
      >
        <g
          className="estate-scene"
          data-enlarged={zoom > 1}
          style={{ '--map-zoom': zoom } as CSSProperties}
        >
          <EstateTerrain
            region={estate.region}
            season={date.season}
            wet={sky.name === 'Light rain' || sky.name === 'Overcast'}
          />
          <EstateLanes />
          <g aria-hidden="true">
            {[
              [159, 129, 0.7],
              [85, 166, 0.66],
              [109, 193, 1],
              [143, 206, 0.56],
              [824, 101, 0.92],
              [849, 119, 1.2],
              [885, 133, 0.66],
              [925, 158, 0.95],
              [898, 171, 0.78],
              [948, 412, 0.72],
              [921, 431, 1.1],
              [901, 455, 0.62],
              [855, 484, 0.9],
              [190, 554, 0.8],
              [218, 574, 0.65],
              [705, 555, 0.7],
              [725, 581, 1],
              [756, 596, 0.6],
              [799, 543, 0.6],
            ].map(([x, y, scale], i) => (
              <EstateTree
                key={i}
                x={x + (estate.region === 'mosel' ? 22 : 0)}
                y={y}
                scale={scale}
                kind={treeKind}
                season={date.season}
              />
            ))}
          </g>
          <Garden decor={estate.decor} />
          {[6, 4, 1, 3, 2, 5].map((local) => {
            const id = plotId(estate.id, district, local);
            const p = state.plots.find((p) => p.id === id)!;
            const l = getLand(state, id);
            const ready = readyToHarvest(p, state.week);
            const active = selected === id;
            const grape = p.variety ? getVariety(state, p.variety) : null;
            const harvested = p.harvestedYear === date.year;
            const status = harvested
              ? 'Harvested'
              : date.season === 'Winter'
                ? 'Dormant'
                : `${Math.round(p.growth)}% ripe`;
            const detail = !p.owned
              ? `Available · $${l.cost.toLocaleString()}`
              : grape
                ? `${grape.name} · ${status}`
                : 'Ready to plant';
            return (
              <g
                key={id}
                transform={`translate(${l.x} ${l.y})`}
                role="button"
                tabIndex={preview ? undefined : 0}
                aria-label={`${l.name}, ${p.owned ? (grape?.name ?? 'empty parcel') : 'available to buy'}${ready ? ', ready to harvest' : ''}${p.expansions ? `, expanded to ${l.area} hectares` : ''}`}
                aria-pressed={active}
                onClick={() => onSelect(id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelect(id);
                  }
                }}
                className={`map-parcel ${active ? 'selected' : ''}`}
              >
                <title>
                  {l.name} · {l.soil} · {l.area} ha{ready && ' · Harvest ready'}
                </title>
                <path
                  d={PARCEL}
                  transform="translate(0 5)"
                  fill="#74602c"
                  opacity=".18"
                />
                <path
                  className="parcel-surface"
                  d={PARCEL}
                  fill={p.owned ? palette.soil : palette.meadow}
                  stroke={
                    active ? 'var(--wine)' : p.owned ? '#a89e6e' : '#868b60'
                  }
                  strokeWidth={active ? 4 : 2}
                  strokeLinecap="round"
                  strokeDasharray={p.owned ? undefined : '8 7'}
                />
                <VineRows
                  plot={p}
                  season={date.season}
                  grapeColor={grape?.color}
                  harvested={harvested}
                />
                {state.grapes.some(
                  (g) => g.parcel?.id === id && g.picked === state.week,
                ) && <PickingCrew />}
                {p.vines?.heritage && (
                  <g transform="translate(-95 -29)">
                    <path
                      d="M0 0H26L20-10L26-20H0V20"
                      fill="#873d49"
                      stroke="#efd58e"
                      strokeWidth="3"
                    />
                  </g>
                )}
                {(p.expansions ?? 0) > 0 && (
                  <g transform="translate(72 -20)">
                    <rect
                      x="-27"
                      y="-13"
                      width="54"
                      height="22"
                      rx="8"
                      fill="#fcfaf0"
                      stroke="#b7b888"
                    />
                    <text
                      textAnchor="middle"
                      y="2"
                      fontSize="11"
                      fill="#515440"
                    >
                      {l.area} ha
                    </text>
                  </g>
                )}
                {!p.owned && (
                  <g
                    transform="translate(0 -9)"
                    stroke="#626e47"
                    fill="none"
                    strokeWidth="2"
                  >
                    <path d="M-7 0v-5a7 7 0 0 1 14 0v5" />
                    <rect x="-10" y="0" width="20" height="16" rx="3" />
                  </g>
                )}
                {p.owned && !p.variety && (
                  <g stroke="#78623e" strokeLinecap="round" strokeWidth="3">
                    <path d="M-7 0H7M0-7V7" />
                  </g>
                )}
                <g className="parcel-label" textAnchor="middle">
                  <rect
                    x="-94"
                    y="-20"
                    width="188"
                    height="50"
                    rx="14"
                    fill="#4e482b"
                    opacity=".12"
                  />
                  <rect
                    x="-94"
                    y="-23"
                    width="188"
                    height="50"
                    rx="14"
                    fill={active ? 'var(--wine)' : 'var(--page)'}
                  />
                  <text
                    y="-2"
                    fill={active ? 'var(--page)' : 'var(--ink)'}
                    fontSize="16"
                    fontWeight="650"
                  >
                    {l.name}
                  </text>
                  <text
                    y="16"
                    fill={active ? '#ffede8' : 'var(--muted)'}
                    fontSize="13"
                    textLength={detail.length > 26 ? 172 : undefined}
                    lengthAdjust="spacingAndGlyphs"
                  >
                    {detail}
                  </text>
                  {ready && (
                    <g className="harvest-flag" transform="translate(87 -20)">
                      <title>Harvest ready</title>
                      <circle
                        r="15"
                        fill="#f6cf78"
                        stroke="var(--page)"
                        strokeWidth="2"
                      />
                      <Grape
                        x="-10"
                        y="-10"
                        size={20}
                        color="#624119"
                        strokeWidth={2.25}
                      />
                    </g>
                  )}
                </g>
              </g>
            );
          })}
          <g
            role="button"
            tabIndex={preview ? undefined : 0}
            aria-label="Open the winery cellar"
            onClick={onCellar}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onCellar();
              }
            }}
            className="winery-building"
          >
            <Manor state={state} />
            <g className="winery-label">
              <rect
                x="-54"
                y="-16"
                width="108"
                height="32"
                rx="12"
                fill="var(--page)"
              />
              <text
                textAnchor="middle"
                y="5"
                fontSize="14"
                fill="var(--ink)"
                fontWeight="600"
              >
                Winery ↗
              </text>
            </g>
          </g>
          <RegionalBuilding region={estate.region} x={895} y={302} small />
          <EstateTree
            season={date.season}
            kind={treeKind}
            x={381}
            y={154}
            scale={0.82}
          />
          <EstateTree
            season={date.season}
            kind={treeKind}
            x={587}
            y={159}
            scale={0.9}
          />
          <EstateTree
            season={date.season}
            kind={treeKind}
            x={947}
            y={299}
            scale={0.78}
          />
          <g className="estate-gate" aria-hidden="true" pointerEvents="none">
            <GatePosts gate={estate.decor?.gate} />
            <path d="M-105-22v40M105-22v40" stroke="#99815e" strokeWidth="5" />
            <rect
              x="-116"
              y="-34"
              width="232"
              height="38"
              rx="9"
              fill={
                ['var(--forest)', '#854035', '#273644'][estate.decor?.gate ?? 0]
              }
              stroke="var(--gold)"
              strokeWidth="2"
            />
            <text
              x="14"
              y="-11"
              textAnchor="middle"
              fontSize="14"
              fontWeight="550"
              fill="#fff7e2"
              textLength={estate.name.length > 19 ? 180 : undefined}
              lengthAdjust="spacingAndGlyphs"
            >
              {estate.name}
            </text>
            <g transform="translate(-111 -31) scale(.48)">
              <path
                d="M7 6Q32 -2 57 6V35Q57 54 32 64Q7 54 7 35Z"
                fill="var(--page)"
              />
              <CrestDrawing
                identity={state.houseIdentity ?? DEFAULT_HOUSE}
                name={state.name}
              />
            </g>
          </g>
          {state.grapes.some(
            (grapes) => (grapes.estateId ?? 1) === estate.id,
          ) && (
            <g
              className="harvest-crates"
              aria-hidden="true"
              transform="translate(648 287) scale(.85)"
            >
              {[0, 1, 2].map((i) => (
                <g key={i} transform={`translate(${i * 21} ${(i % 2) * 13})`}>
                  <path d="M-16-8 4-19 22-9 2 3Z" fill="#b09565" />
                  <path d="M-16-8V8L2 19V3Z" fill="#ab8457" />
                  <path d="M2 3 22-9V8L2 19Z" fill="#c8a473" />
                  <path
                    d="M-13-3 0 5m-13 1 13 8M5 6 19-2m-14 14 14-8"
                    stroke="#e7cf9e"
                  />
                  <g fill="#755068">
                    <circle cx="0" cy="-10" r="4" />
                    <circle cx="8" cy="-10" r="4" />
                    <circle cx="4" cy="-5" r="4" />
                  </g>
                </g>
              ))}
            </g>
          )}
          <g
            transform="translate(107 343)"
            pointerEvents="none"
            aria-hidden="true"
          >
            <ellipse
              cx="13"
              cy="5"
              rx="31"
              ry="10"
              fill="#6e532f"
              opacity=".18"
            />
            <path d="M-15 -9L17 -27L41 -14L9 5Z" fill="#b88047" />
            <path d="M-15 -9V2L9 15V5Z" fill="#b45f3e" />
            <path d="M9 5L41 -14V-2L9 15Z" fill="#de8a51" />
            <path d="M-10 -12L-7 -24L6 -31L26 -20V-5L11 4Z" fill="#fff2cd" />
            <path
              d="M-7 -21L10 -12V0L-9 -10ZM13 -12L23 -18V-7L13 -1Z"
              fill="#557776"
            />
            <path d="M-12 -1L6 9" stroke="#f5dfa8" strokeWidth="3" />
            <g fill="#edcf94" stroke="#4e5147" strokeWidth="4">
              <circle cx="-9" cy="6" r="4" />
              <circle cx="16" cy="11" r="4" />
              <circle cx="35" cy="0" r="4" />
            </g>
          </g>
          <VisitorGrounds state={state} />
          {state.upgrades.includes('tasting') && (
            <g transform="translate(287 562)" pointerEvents="none">
              <ellipse rx="34" ry="19" fill="#d4c99f" />
              <path d="M0-35V0" stroke="#998567" strokeWidth="3" />
              <path d="M-31-30Q0-65 31-30L0-17Z" fill="#f5eee0" />
              <path d="M0-50 0-17 31-30Z" fill="#c5a28b" />
              <ellipse cy="-5" rx="17" ry="9" fill="#e9dfc5" />
            </g>
          )}
          <g fill="#d8d8bb">
            <ellipse cx="188" cy="284" rx="9" ry="5" />
            <ellipse cx="839" cy="335" rx="13" ry="7" />
            <ellipse cx="203" cy="293" rx="5" ry="3" />
          </g>
        </g>
      </svg>
      {!preview && (
        <>
          <div className="map-legend">
            <span>
              <i className="legend-owned" />
              Your land
            </span>
            <span>
              <i className="legend-available" />
              Available land
            </span>
            <span className="map-hint">
              Click a parcel to make it your own.
            </span>
          </div>
          <div className="map-controls">
            <button
              aria-label="Zoom out"
              disabled={zoom <= 0.8}
              onClick={() => setZoom((z) => Math.max(0.8, z - 0.15))}
            >
              <Minus size={15} />
            </button>
            <button aria-label="Reset map zoom" onClick={() => setZoom(1)}>
              <Maximize2 size={14} />
            </button>
            <button
              aria-label="Zoom in"
              disabled={zoom >= 1.45}
              onClick={() => setZoom((z) => Math.min(1.45, z + 0.15))}
            >
              <Plus size={15} />
            </button>
          </div>
          <div className="compass">
            <span>N</span>
            <svg viewBox="0 0 30 36" width="27">
              <path d="M15 0 24 30 15 23 6 30Z" fill="#748565" />
              <path d="M15 0V23L6 30Z" fill="#a8b291" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
