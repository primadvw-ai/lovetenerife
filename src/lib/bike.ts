import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'norte' | 'teide';
export type Diff = 'easy' | 'mid' | 'hard';
export interface BikeRoute {
  cat: BikeCat; n: number; name: string; slug: string; diff: Diff; km: number; gain: number;
  start: string; via: string; note: string | null; loop: string | null; oneway?: boolean;
  gpx: string | null;
  src?: Record<Lang, string>; desc?: Record<Lang, string>; family?: boolean;
  links: { rwgps: string | null; wikiloc: string | null; outdooractive: string | null; komoot: string | null };
  poly: [number, number][] | null; prof: [number, number][] | null;
}
export const routes = bikeData as unknown as BikeRoute[];
export const CATS: BikeCat[] = ['norte', 'teide'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  norte: { label: {"it": "Il nord", "de": "Der Norden", "en": "The north", "es": "El norte"}, claim: {"it": "Dal mare ai boschi, tra paesi e vigneti", "de": "Vom Meer in die Wälder, zwischen Orten und Weinbergen", "en": "From the sea to the forests, through towns and vineyards", "es": "Del mar a los bosques, entre pueblos y viñedos"}, intro: {"it": "Le salite brevi del nord: da La Laguna al bosco di Anaga e da Puerto de la Cruz a La Orotava.", "de": "Die kurzen Anstiege im Norden: von La Laguna in den Anaga-Wald und von Puerto de la Cruz nach La Orotava.", "en": "The short climbs of the north: from La Laguna into the Anaga forest and from Puerto de la Cruz to La Orotava.", "es": "Las subidas cortas del norte: de La Laguna al bosque de Anaga y de Puerto de la Cruz a La Orotava."}, map: '' },
  teide: { label: {"it": "Il Teide e il sud", "de": "Der Teide und der Süden", "en": "Teide and the south", "es": "El Teide y el sur"}, claim: {"it": "Sopra le nuvole e lungo la costa del sole", "de": "Über den Wolken und an der Sonnenküste", "en": "Above the clouds and along the sunny coast", "es": "Sobre las nubes y por la costa del sol"}, intro: {"it": "La traversata di Las Cañadas a oltre 2.000 metri e la strada dalla costa di Los Cristianos al paese di Adeje.", "de": "Die Fahrt durch Las Cañadas auf über 2.000 Metern und die Straße von der Küste bei Los Cristianos hinauf nach Adeje.", "en": "The ride across Las Cañadas at over 2,000 metres and the road from the coast at Los Cristianos up to Adeje town.", "es": "La travesía de Las Cañadas a más de 2.000 metros y la carretera de la costa de Los Cristianos al pueblo de Adeje."}, map: '' },
};

export const DIFF: Record<Diff, Record<Lang, string>> = {
  easy: { it: 'Facile', de: 'Leicht', en: 'Easy', es: 'Fácil' },
  mid: { it: 'Intermedio', de: 'Mittel', en: 'Intermediate', es: 'Intermedia' },
  hard: { it: 'Difficile', de: 'Schwer', en: 'Hard', es: 'Difícil' },
};

export const NOTES: Record<string, Record<Lang, string>> = {
  cruz: {"it": "Salita di circa 400 metri su strada aperta al traffico, spesso nella nebbia: luci accese. Sola andata.", "de": "Anstieg von etwa 400 Metern auf einer befahrenen Straße, oft im Nebel: Licht an. Einfache Strecke.", "en": "A climb of about 400 metres on a road open to traffic, often in mist: lights on. One way.", "es": "Subida de unos 400 metros por carretera abierta al tráfico, a menudo con niebla: luces encendidas. Solo ida."},
  orotava: {"it": "Salita di quasi 350 metri in città, con tratti ripidi e traffico: meglio in e-bike. Sola andata.", "de": "Fast 350 Höhenmeter durch bebautes Gebiet, mit steilen Abschnitten und Verkehr: besser mit dem E-Bike. Einfache Strecke.", "en": "Almost 350 metres of climbing through built-up areas, with steep sections and traffic: best by e-bike. One way.", "es": "Casi 350 metros de subida por zona urbana, con tramos empinados y tráfico: mejor en e-bike. Solo ida."},
  canadas: {"it": "Oltre 2.000 metri di quota: aria sottile, sole forte e freddo d'inverno. Nessun servizio lungo la strada: porta acqua e una giacca. Sola andata.", "de": "Über 2.000 Meter Höhe: dünne Luft, starke Sonne und im Winter Kälte. Keine Versorgung unterwegs: Wasser und Jacke mitnehmen. Einfache Strecke.", "en": "Above 2,000 metres: thin air, strong sun and cold in winter. No services along the road: bring water and a jacket. One way.", "es": "Por encima de 2.000 metros: aire fino, sol fuerte y frío en invierno. Sin servicios por el camino: lleva agua y chaqueta. Solo ida."},
  adeje: {"it": "Tratti su strade molto trafficate nelle zone turistiche e salita finale di circa 300 metri. Sola andata.", "de": "Abschnitte auf stark befahrenen Straßen in den Urlaubsorten und ein Schlussanstieg von etwa 300 Metern. Einfache Strecke.", "en": "Sections on busy roads through the resorts and a final climb of about 300 metres. One way.", "es": "Tramos por vías con mucho tráfico en las zonas turísticas y subida final de unos 300 metros. Solo ida."},
};

export const fmtKm = (km: number, lang: Lang) => (lang === 'en' ? String(km) : String(km).replace('.', ','));

export const oneWay = (r: BikeRoute) => !!r.oneway;

/** Percorso SVG dalla traccia, in un riquadro w×h */
export function routePath(poly: [number, number][] | null, w = 400, h = 300, pad = 16) {
  if (!poly || poly.length < 2) return { d: '', start: null as null | [number, number] };
  const lat0 = poly.reduce((s, p) => s + p[1], 0) / poly.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = poly.map((p) => p[0] * k), ys = poly.map((p) => -p[1]);
  const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((w - 2 * pad) / (maxx - minx || 1), (h - 2 * pad) / (maxy - miny || 1));
  const ox = (w - (maxx - minx) * s) / 2, oy = (h - (maxy - miny) * s) / 2;
  const pts = xs.map((x, i) => [ox + (x - minx) * s, oy + (ys[i] - miny) * s] as [number, number]);
  return { d: 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L'), start: pts[0] };
}

/** Profilo altimetrico SVG */
export function profilePath(prof: [number, number][] | null, w = 800, h = 160, pad = 6) {
  if (!prof || prof.length < 2) return { line: '', area: '', min: 0, max: 0 };
  const maxd = prof[prof.length - 1][0] || 1;
  const es = prof.map((p) => p[1]);
  const min = Math.min(...es), max = Math.max(...es);
  const sy = (h - 2 * pad) / (max - min || 1);
  const pts = prof.map((p) => [(p[0] / maxd) * w, h - pad - (p[1] - min) * sy]);
  const line = 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  return { line, area: line + `L${w} ${h}L0 ${h}Z`, min: Math.round(min), max: Math.round(max) };
}
