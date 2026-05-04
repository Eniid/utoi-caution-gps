'use client';

import type { Race } from '@/lib/races';
import { CheckIcon } from './icons';

type RaceChipProps = {
  race: Race;
  selected: boolean;
  onSelect: () => void;
};

export function RaceChip({ race, selected, onSelect }: RaceChipProps) {
  return (
    <button
      type="button"
      className={'race-chip' + (selected ? ' selected' : '')}
      onClick={onSelect}
      aria-pressed={selected}
    >
      <div className="race-info">
        <div className="race-name">{race.name}</div>
        <div className="race-meta">
          {race.distance} · {race.dplus} · {race.date}
        </div>
      </div>
      <div className="race-check" aria-hidden="true">
        {selected && <CheckIcon size={13} color="var(--bg)" strokeWidth={3} />}
      </div>
    </button>
  );
}
