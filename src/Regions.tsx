import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Dices,
  Grape,
  HardDrive,
  Layers,
  MapPin,
  Shuffle,
  Sprout,
  Sun,
} from 'lucide-react';
import { REGIONS, REGION_IDS, VARIETIES, newGame } from './game';
import type { GameState, RegionId } from './game';
import { generateEstateName } from './estateNames';
import { RegionLandscape } from './RegionLandscape';

export default function RegionSetup({
  onStart,
  onCancel,
}: {
  onStart: (game: GameState) => void;
  onCancel?: () => void;
}) {
  const [region, setRegion] = useState<RegionId>('bordeaux');
  const [name, setName] = useState('Domaine Bellevue');
  const r = REGIONS[region];
  const index = REGION_IDS.indexOf(region);
  function cycleRegion(direction: number) {
    setRegion(
      REGION_IDS[(index + direction + REGION_IDS.length) % REGION_IDS.length],
    );
  }

  return (
    <main className="setup-page">
      <header className="setup-header">
        <div className="wordmark">
          <img src="/favicon.svg" alt="" />
          Terroir
          <span>Winery Tycoon</span>
        </div>
        {onCancel && (
          <button className="text-button" onClick={onCancel}>
            <ArrowLeft size={16} /> Return to estate
          </button>
        )}
      </header>
      <section className="region-choice">
        <h1>
          Create your <em>estate</em>
        </h1>
        <p className="setup-intro">
          Start with <strong>$12,500</strong>, three parcels, and two grape
          varieties.
        </p>
        <div className="region-list-heading">
          <h2>Wine region</h2>
          <button
            className="text-button"
            onClick={() => {
              const choices = REGION_IDS.filter((id) => id !== region);
              setRegion(choices[Math.floor(Math.random() * choices.length)]);
            }}
          >
            <Shuffle size={16} /> Surprise me
          </button>
        </div>
        <div className="region-options" role="group" aria-label="Wine region">
          {REGION_IDS.map((id) => (
            <button
              key={id}
              className="region-option"
              aria-pressed={region === id}
              onClick={() => setRegion(id)}
            >
              <span className="region-stamp" aria-hidden="true">
                <RegionLandscape region={id} />
              </span>
              <span>
                <strong>{REGIONS[id].name}</strong>
                <small>{REGIONS[id].country}</small>
              </span>
              {region === id && <Check size={17} strokeWidth={2.5} />}
            </button>
          ))}
        </div>
      </section>

      <section className="region-preview" aria-label="Regional guide">
        <div className="region-art">
          <RegionLandscape key={region} region={region} poster />
        </div>
        <div className="region-description">
          <div className="region-title">
            <div aria-live="polite" aria-atomic="true">
              <span className="region-country">
                <MapPin size={16} />
                {r.country}
              </span>
              <h2>{r.name}</h2>
            </div>
            <div className="region-paging">
              <button
                aria-label="Previous region"
                onClick={() => cycleRegion(-1)}
              >
                <ChevronLeft size={21} />
              </button>
              <button aria-label="Next region" onClick={() => cycleRegion(1)}>
                <ChevronRight size={21} />
              </button>
            </div>
          </div>
          <p>{r.description}</p>
          <dl className="region-facts">
            <div>
              <dt>
                <Sun />
                Climate
              </dt>
              <dd>{r.climate}</dd>
            </div>
            <div>
              <dt>
                <Layers />
                Soils
              </dt>
              <dd>{[...new Set(r.soils)].slice(0, 3).join(' · ')}</dd>
            </div>
            <div>
              <dt>
                <Sprout />
                Starting vines
              </dt>
              <dd>{r.starters.map((id) => VARIETIES[id].name).join(' & ')}</dd>
            </div>
          </dl>
          <div className="signature-grapes">
            <Grape size={21} />
            <div>
              <h3>
                Regional favorites <span>15% off vines</span>
              </h3>
              <p>{r.signature.map((id) => VARIETIES[id].name).join(' · ')}</p>
            </div>
          </div>
        </div>
      </section>
      <form
        className="setup-footer"
        onSubmit={(e) => {
          e.preventDefault();
          onStart(newGame(region, name));
        }}
      >
        <div className="estate-name-heading">
          <label htmlFor="new-estate-name">Estate name</label>
          <button
            type="button"
            className="text-button"
            aria-label="Generate estate name"
            title={`Generate a name inspired by ${r.name}`}
            onClick={() => setName(generateEstateName(region, name))}
          >
            <Dices size={17} /> Generate
          </button>
        </div>
        <input
          id="new-estate-name"
          value={name}
          maxLength={32}
          required
          onChange={(e) => setName(e.target.value)}
        />
        {onCancel && (
          <p className="setup-warning">
            Starting replaces your current estate. Export its save first to keep
            both.
          </p>
        )}
        <button
          className="button primary"
          disabled={!name.trim()}
          type="submit"
        >
          {onCancel ? 'Start new estate' : 'Begin your estate'}
          <ArrowRight size={19} />
        </button>
        <p>
          <HardDrive size={15} /> Progress saves automatically in this browser.
        </p>
      </form>
    </main>
  );
}
