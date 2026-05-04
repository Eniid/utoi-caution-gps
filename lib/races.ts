export type RaceId = 'utg' | 'speedgoat';

export type Race = {
  id: RaceId;
  name: string;
  distance: string;
  dplus: string;
  date: string;
  cat: string;
};

export const RACES: Race[] = [
  {
    id: 'utg',
    name: 'Ultra Trail des Géants',
    distance: '174 KM',
    dplus: '10 860 D+',
    date: '14 mai 2026',
    cat: 'XXL',
  },
  {
    id: 'speedgoat',
    name: "Speed'Goat 128",
    distance: '132 KM',
    dplus: '8 024 D+',
    date: '15 mai 2026',
    cat: 'XL',
  },
];

export const findRace = (id?: string | null): Race | undefined =>
  RACES.find((r) => r.id === id);

export const DEPOSIT_AMOUNT = 25;
