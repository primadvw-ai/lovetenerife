import type { Lang } from './i18n';
import bikeData from '../data/bike.json';

export type BikeCat = 'norte' | 'teide' | 'sur';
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
export const CATS: BikeCat[] = ['norte', 'teide', 'sur'];

export const CAT: Record<BikeCat, { label: Record<Lang, string>; claim: Record<Lang, string>; intro: Record<Lang, string>; map: string }> = {
  norte: { label: {"it": "Il nord", "de": "Der Norden", "en": "The north", "es": "El norte"}, claim: {"it": "Dal mare ai boschi, tra paesi e vigneti", "de": "Vom Meer in die Wälder, zwischen Orten und Weinbergen", "en": "From the sea to the forests, through towns and vineyards", "es": "Del mar a los bosques, entre pueblos y viñedos"}, intro: {"it": "Le salite brevi del nord: da La Laguna al bosco di Anaga e da Puerto de la Cruz a La Orotava.", "de": "Die kurzen Anstiege im Norden: von La Laguna in den Anaga-Wald und von Puerto de la Cruz nach La Orotava.", "en": "The short climbs of the north: from La Laguna into the Anaga forest and from Puerto de la Cruz to La Orotava.", "es": "Las subidas cortas del norte: de La Laguna al bosque de Anaga y de Puerto de la Cruz a La Orotava."}, map: '' },
  teide: { label: {"it": "Il Teide e il sud", "de": "Der Teide und der Süden", "en": "Teide and the south", "es": "El Teide y el sur"}, claim: {"it": "Sopra le nuvole e lungo la costa del sole", "de": "Über den Wolken und an der Sonnenküste", "en": "Above the clouds and along the sunny coast", "es": "Sobre las nubes y por la costa del sol"}, intro: {"it": "La traversata di Las Cañadas a oltre 2.000 metri e la strada dalla costa di Los Cristianos al paese di Adeje.", "de": "Die Fahrt durch Las Cañadas auf über 2.000 Metern und die Straße von der Küste bei Los Cristianos hinauf nach Adeje.", "en": "The ride across Las Cañadas at over 2,000 metres and the road from the coast at Los Cristianos up to Adeje town.", "es": "La travesía de Las Cañadas a más de 2.000 metros y la carretera de la costa de Los Cristianos al pueblo de Adeje."}, map: '' },
  sur: { label: {"en": "The south and the coast", "es": "El sur y la costa", "it": "Il sud e la costa", "de": "Der Süden und die Küste"}, claim: {"en": "Seafronts and sunny beaches", "es": "Paseos y playas al sol", "it": "Lungomari e spiagge al sole", "de": "Promenaden und Strände in der Sonne"}, intro: {"en": "The seafronts of Costa Adeje and the coast at El Médano, almost flat and sunny all year.", "es": "Los paseos de Costa Adeje y la costa de El Médano, casi llanos y con sol todo el año.", "it": "I lungomari di Costa Adeje e la costa di El Médano, quasi in piano e con il sole tutto l’anno.", "de": "Die Promenaden der Costa Adeje und die Küste von El Médano, fast flach und mit Sonne das ganze Jahr."}, map: '' },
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
  hidalgo: {"en": "Short, with a few ups and downs. Stop for sunset at the Punta del Hidalgo lighthouse. One way.", "es": "Corta, con algún repecho. En el faro de Punta del Hidalgo merece la pena el atardecer. Solo ida.", "it": "Breve, con qualche saliscendi. Al faro di Punta del Hidalgo il tramonto vale la sosta. Sola andata.", "de": "Kurz, mit leichtem Auf und Ab. Am Leuchtturm von Punta del Hidalgo lohnt der Sonnenuntergang. Einfache Strecke."},
  icod: {"en": "A steady climb of about 240 metres on the TF-42, with traffic. Better on an e-bike. One way.", "es": "Subida constante de unos 240 metros por la TF-42, con tráfico. Mejor en e-bike. Solo ida.", "it": "Salita costante di circa 240 metri sulla TF-42, con traffico. Meglio in e-bike. Sola andata.", "de": "Stetiger Anstieg von etwa 240 Metern auf der TF-42, mit Verkehr. Besser mit E-Bike. Einfache Strecke."},
  sanandres: {"en": "Flat, but on a road with port traffic: best on Sunday morning. One way.", "es": "Llano, pero por carretera con tráfico del puerto: mejor el domingo por la mañana. Solo ida.", "it": "In piano, ma su strada con traffico portuale: meglio la domenica mattina. Sola andata.", "de": "Flach, aber auf einer Straße mit Hafenverkehr: am besten sonntags früh. Einfache Strecke."},
  caleta: {"en": "Easy and sunny all year. Ride at walking pace on the pedestrian promenade. One way.", "es": "Fácil y soleado todo el año. En el paseo peatonal, a paso de peatón. Solo ida.", "it": "Facile e soleggiato tutto l’anno. Sul lungomare pedonale si va a passo d’uomo. Sola andata.", "de": "Leicht und das ganze Jahr sonnig. Auf der Fußgängerpromenade nur Schritttempo. Einfache Strecke."},
  tejita: {"en": "Short; it is often very windy. One way.", "es": "Corta; suele haber mucho viento. Solo ida.", "it": "Breve; c’è spesso vento forte. Sola andata.", "de": "Kurz; oft starker Wind. Einfache Strecke."},
  tauce: {"en": "A demanding climb of almost 800 metres to over 2,000 m altitude: bring water, a jacket and lights. One way.", "es": "Subida exigente de casi 800 metros, por encima de los 2.000 de altitud: agua, chaqueta y luces. Solo ida.", "it": "Salita impegnativa di quasi 800 metri, oltre i 2.000 di quota: acqua, giacca e luci. Sola andata.", "de": "Anspruchsvoller Anstieg von fast 800 Höhenmetern auf über 2.000 Meter: Wasser, Jacke und Licht mitnehmen. Einfache Strecke."},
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
