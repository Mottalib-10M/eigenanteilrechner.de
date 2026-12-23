/**
 * Moteur du site : fonctions pures, toutes tirées de params-2026.json (RECETTE §4, §17).
 * Sources : § 55, § 27a, § 29, § 39, § 61 SGB V ; § 5 GOZ et Anlage 1 ; § 5 GOÄ et Anlage ; KZBV 2026.
 */
import { P } from './params';

export type Jahr = '2026' | '2027';
export interface Befund { nr: string; de: string; en: string; eur: number[] }

export const BEFUNDE: Befund[] = P.festzuschuss.befunde;
export const STUFEN = P.festzuschuss.stufen; // 0,6 · 0,7 · 0,75 · 1,0
/** 0 = ohne Bonus, 1 = Bonus 70 %, 2 = Bonus 75 %, 3 = Härtefall 100 %. */
export type Stufe = 0 | 1 | 2 | 3;

const r2 = (x: number) => Math.round(x * 100 + Number.EPSILON * 100) / 100;

export function befund(nr: string): Befund {
  const b = BEFUNDE.find((x) => x.nr === nr);
  if (!b) throw new Error(`Befund ${nr} inconnu`);
  return b;
}

/** Taux à partir du 1.1.2027 (BGBl. 2026 I Nr. 228) : 50 · 60 · 65 · 100 %. */
export const STUFEN_2027 = P.ab_2027.festzuschuss_stufen;
/** Montants au 1.1.2027 par Befund (50 · 60 · 65 · 100 %) : G-BA, Beschluss du 17.12.2026, partie B, lus un à un. */
const EUR_2027: Record<string, number[]> = P.ab_2027.betraege;
/** Festzuschuss d'un Befund, multiplié par le nombre d'unités (« je Zahn », « je Kiefer »…). Montants KZBV 2026.
 *  ab2027 : HKP bewilligt ab dem 1.1.2027 (§ 55 Abs. 6 n. F.) → montants 2027 du G-BA (jamais recalculés). */
export const festzuschuss = (nr: string, stufe: Stufe, anzahl = 1, ab2027 = false) =>
  r2((ab2027 ? (EUR_2027[befund(nr).nr] ?? []) : befund(nr).eur)[stufe] * anzahl);

/** Bonus d'après le Bonusheft (§ 55 Abs. 1 S. 3-7 SGB V).
 *  jahre : années civiles complètes de contrôle sans interruption ; luecke : une seule interruption sur 10 ans. */
export function bonusStufe(jahre: number, luecke = false): { stufe: Stufe; kann75: boolean } {
  if (jahre >= 10 && !luecke) return { stufe: 2, kann75: false };
  if (jahre >= 10 && luecke) return { stufe: 1, kann75: true }; // Kann-Regel S. 7 : la caisse peut accorder 75 %
  if (jahre >= 5) return { stufe: 1, kann75: false };
  return { stufe: 0, kann75: false };
}

/** Eigenanteil = facture − subvention, jamais négatif ; la caisse ne paie jamais plus que la facture. */
export const eigenanteil = (rechnung: number, zuschuss: number) => r2(Math.max(0, rechnung - Math.min(zuschuss, rechnung)));

/** Limite de revenu Härtefall (§ 55 Abs. 2 S. 2 Nr. 1 et S. 6) : 40 % de la Bezugsgröße mensuelle,
 *  + 15 % pour le 1er Angehöriger, + 10 % pour chaque suivant. */
export function haertefallGrenze(angehoerige: number, jahr: Jahr = '2026'): number {
  const H = P.haertefall;
  const bzg = H.bezugsgroesse[jahr].monat;
  const n = Math.max(0, Math.floor(angehoerige));
  const satz = H.anteil + (n >= 1 ? H.erster_angehoeriger : 0) + Math.max(0, n - 1) * H.weitere_angehoerige;
  return r2(bzg * satz);
}
export const bezugsgroesseEntwurf = (jahr: Jahr) => P.haertefall.bezugsgroesse[jahr].status === 'entwurf';

export interface HaertefallErgebnis { art: 'voll' | 'gleitend' | 'kein'; grenze: number; kasse: number; eigen: number; zusatz: number; fzBonus: number; fz100: number }
/**
 * Härtefall (§ 55 Abs. 2) et gleitende Härtefallregelung (§ 55 Abs. 3) pour un Befund.
 * - voll : la caisse paie 100 % de la Regelversorgung (FZ 60 % + 40 %), au plus la facture.
 * - gleitend : zusatz = FZ 60 % − 3 × (revenu − limite), si positif ; total ≤ FZ 100 % et ≤ facture.
 *   Le bonus (70/75 %) reste dû : la caisse verse le plus élevé de FZ bonus et FZ bonus + zusatz plafonné.
 *   shortcut: interaction bonus × gleitend lue dans le seul texte de loi ; à confronter à la pratique KZBV avant 2027.
 */
export function haertefall(o: { einkommen: number; angehoerige: number; leistung: boolean; nr: string; anzahl: number; rechnung: number; stufe: Stufe; jahr?: Jahr }): HaertefallErgebnis {
  const grenze = haertefallGrenze(o.angehoerige, o.jahr ?? '2026');
  const neu = o.jahr === '2027'; // 2027 = HKP bewilligt ab dem 1.1.2027 : taux 50/60/65 %, Härtefall + 50 %
  const fz60 = festzuschuss(o.nr, 0, o.anzahl, neu);
  const fz100 = festzuschuss(o.nr, 3, o.anzahl, neu);
  const fzBonus = festzuschuss(o.nr, o.stufe, o.anzahl, neu);
  const cap = (x: number) => r2(Math.min(x, fz100, o.rechnung));
  if (o.leistung || o.einkommen <= grenze) {
    const kasse = cap(fz100);
    return { art: 'voll', grenze, kasse, eigen: eigenanteil(o.rechnung, kasse), zusatz: r2(kasse - Math.min(fzBonus, o.rechnung)), fzBonus, fz100 };
  }
  const zusatz = r2(Math.max(0, fz60 - P.haertefall.faktor_gleitend * (o.einkommen - grenze)));
  const kasse = cap(fzBonus + zusatz);
  return { art: zusatz > 0 ? 'gleitend' : 'kein', grenze, kasse, eigen: eigenanteil(o.rechnung, kasse), zusatz: r2(kasse - Math.min(fzBonus, o.rechnung)), fzBonus, fz100 };
}
/** Revenu à partir duquel la gleitende Regelung ne donne plus rien : limite + FZ 60 % / 3. */
export const gleitendBis = (grenze: number, fz60: number) => r2(grenze + fz60 / P.haertefall.faktor_gleitend);

/** Honoraire GOZ (§ 5 Abs. 1 GOZ) : points × Punktwert × facteur, arrondi au cent APRÈS le facteur. */
export function goz(nr: keyof typeof P.goz.nr | string, faktor: number, anzahl = 1): number {
  const pts = (P.goz.nr as Record<string, number>)[nr];
  if (pts === undefined) throw new Error(`GOZ ${nr} inconnue`);
  const f = Math.min(P.goz.max, Math.max(P.goz.min, faktor));
  return r2(r2(pts * P.goz.punktwert * f) * anzahl);
}
export const gozPunkte = (punkte: number, faktor: number) => r2(punkte * P.goz.punktwert * Math.min(P.goz.max, Math.max(P.goz.min, faktor)));
export const ueberSchwelleGoz = (faktor: number) => faktor > P.goz.schwelle;

/** Honoraire GOÄ (§ 5 GOÄ). `technisch` : sections A, E, O (1,0-2,5). */
export function goae(nr: string, faktor: number, technisch = false): number {
  const pts = (P.goae.nr as Record<string, number>)[nr];
  if (pts === undefined) throw new Error(`GOÄ ${nr} inconnue`);
  const max = technisch ? P.goae.max_o : P.goae.max;
  const f = Math.min(max, Math.max(P.goae.min, faktor));
  return r2(pts * P.goae.punktwert * f);
}

export const MRT_NR = ['5700', '5705', '5715', '5720', '5721', '5729', '5730'] as const;
/** IRM en privé : région × facteur (1,0-2,5), série complémentaire 5731 au même facteur, 5733 au simple taux,
 *  consultation n° 1 (facteur 2,3). Le plafond 5735 ne vise que plusieurs régions dans la même séance. */
export function mrt(o: { nr: string; faktor: number; kontrast: boolean; analyse: boolean; beratung: boolean }) {
  const region = goae(o.nr, o.faktor, true);
  const serie = o.kontrast ? goae('5731', o.faktor, true) : 0;
  const ana = o.analyse ? goae('5733', 1, true) : 0;
  const ber = o.beratung ? goae('1', P.goae.schwelle) : 0;
  return { region, serie, ana, ber, summe: r2(region + serie + ana + ber) };
}

/** Cataracte : GKV = 0 € d'honoraire, Zuzahlung 10 €/jour si hospitalisation (15 € à partir du 1.1.2027, § 61 n. F. ;
 *  ≥ 18 ans, 28 jours max par an) + surcoût d'une lentille premium choisie. Privé : GOÄ 1375 × facteur par œil. */
export function grauerStar(o: { gkv: boolean; augen: number; faktor: number; tage: number; mehrkosten: number; ab2027?: boolean }) {
  const zuz = Math.min(o.tage, P.zuzahlung.max_tage) * (o.ab2027 ? P.ab_2027.zuzahlung_stationaer_tag : P.zuzahlung.stationaer_tag);
  if (o.gkv) return { honorar: 0, zuzahlung: zuz, mehrkosten: r2(o.mehrkosten * o.augen), summe: r2(zuz + o.mehrkosten * o.augen) };
  const h = r2(goae('1375', o.faktor) * o.augen);
  return { honorar: h, zuzahlung: 0, mehrkosten: r2(o.mehrkosten * o.augen), summe: r2(h + o.mehrkosten * o.augen) };
}

/** Kieferorthopädie enfant (§ 29 Abs. 2, 3, 5 SGB V) : 20 % (10 % 2e enfant) avancés, rendus en fin de traitement ;
 *  Mehrleistungen à charge définitive. */
export function kfoKind(o: { kosten: number; weiteresKind: boolean; mehrleistungen: number }) {
  const satz = o.weiteresKind ? P.kfo.anteil_weiteres_kind : P.kfo.anteil;
  const anteil = r2(o.kosten * satz);
  return { satz, anteil, rueck: anteil, endgueltig: r2(o.mehrleistungen), vorleistung: r2(anteil + o.mehrleistungen) };
}

/** Kinderwunsch : GKV 50 % (§ 27a) si conditions ; Bund-Länder sur le reste (informationsportal-kinderwunsch.de). */
export function kinderwunsch(o: { kosten: number; versuch: number; verheiratet: boolean; alterFrau: number; alterMann: number; landKoop: boolean }) {
  const K = P.kinderwunsch;
  const alterOk = o.alterFrau >= K.alter_min && o.alterFrau < K.alter_max_frau && o.alterMann >= K.alter_min && o.alterMann < K.alter_max_mann;
  const gkvOk = o.verheiratet && alterOk && o.versuch <= K.versuche_ivf;
  const gkv = gkvOk ? r2(o.kosten * K.gkv_anteil) : 0;
  const rest = r2(o.kosten - gkv);
  const satz = !o.landKoop || !alterOk ? 0 : o.verheiratet ? (o.versuch <= 3 ? K.bund_verheiratet_1_3 : K.bund_verheiratet_4) : (o.versuch <= 3 ? K.bund_unverheiratet_1_3 : K.bund_unverheiratet_4);
  const bund = o.versuch > 4 ? 0 : r2(rest * satz);
  const land = bund; // le Land participe au moins autant que le Bund (montant minimal)
  return { alterOk, gkvOk, gkv, bund, land, eigen: r2(Math.max(0, rest - bund - land)) };
}

/** Augenlasern contre lunettes/lentilles : années pour amortir. */
export function lasernAmortisation(o: { preisAuge: number; augen: number; jahresKosten: number }) {
  const gesamt = r2(o.preisAuge * o.augen);
  return { gesamt, jahre: o.jahresKosten > 0 ? Math.round((gesamt / o.jahresKosten) * 10) / 10 : Infinity };
}

/** Droit aux lunettes GKV (§ 33 Abs. 2 SGB V). */
export function sehhilfeAnspruch(o: { alter: number; sph: number; cyl: number }) {
  const S = P.sehhilfen;
  if (o.alter < S.alter_kinder) return 'kind' as const;
  if (Math.abs(o.sph) > S.myopie_hyperopie_dpt || Math.abs(o.cyl) > S.astigmatismus_dpt) return 'erwachsen' as const;
  return 'kein' as const;
}
