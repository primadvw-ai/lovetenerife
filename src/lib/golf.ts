import data from '../data/golf.json';
import type { Lang } from './i18n';

type L3 = Record<Lang, string>;
export interface GolfClub {
  slug: string; name: string; town: string; group: string;
  holes: number; layout: L3; par: string; hotel: boolean; site: string; desc: L3;
}
export const clubs = data as GolfClub[];

export const GROUPS: { key: string; label: L3 }[] = [
  { key: 'sur', label: { en: "South", es: "Sur", it: "Sud", de: "Süden" } },
  { key: 'oeste', label: { en: "West coast", es: "Costa oeste", it: "Costa ovest", de: "Westküste" } },
  { key: 'norte', label: { en: "North", es: "Norte", it: "Nord", de: "Norden" } },
];
export const groupLabel = (g: string, lang: Lang) => GROUPS.find((x) => x.key === g)!.label[lang];

export const holesLabel = (c: GolfClub, lang: Lang) =>
  c.holes ? `${c.holes} ${({ en: "holes", es: "hoyos", it: "buche", de: "Loch" } as L3)[lang]}` : ({ en: "Driving range", es: "Campo de prácticas", it: "Campo pratica", de: "Driving Range" } as L3)[lang];

export const claimMail = (c: GolfClub) =>
  `mailto:info@lovetenerife.eu?subject=${encodeURIComponent('Scheda Lovetenerife: ' + c.name)}`;
