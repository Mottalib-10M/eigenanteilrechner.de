/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber } from '../format';
import { P } from '../engine/params';
import { BEFUNDE } from '../engine/index';
export { P };
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
/** Montant officiel au cent (Festzuschuss, honoraire GOZ/GOÄ) : les centimes font partie du montant légal. */
export const eur2 = (x: number, l: L) => formatMoney(x, Number.isInteger(x) ? 0 : 2, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const EX = P.exemple.valeurs;
/** Phrase d'exemple : celle du site pour les dents, une phrase propre au sujet ailleurs (testeurs du 26/11 : « Bonusheft » sous la FIV). */
export const exemple = (l: L, sujet: 'zahn' | 'kiwu' | 'kind' | 'person' = 'zahn') => sujet === 'zahn' ? P.exemple.description[l]
  : sujet === 'kiwu' ? T(l, `Beispiel Familie Weber: Anna (${EX.alterFrau}) und Tom (${EX.alterMann}); Kosten aus einem Beispiel-Behandlungsplan`, `Example: the Weber family, Anna (${EX.alterFrau}) and Tom (${EX.alterMann}); costs from a sample treatment plan`)
  : sujet === 'kind' ? T(l, `Beispiel Familie Weber: Tochter (${EX.kindAlter}); Beträge aus einem Beispielplan`, `Example: the Weber family’s daughter (${EX.kindAlter}); amounts from a sample plan`)
  : T(l, `Beispiel: Anna Weber (${EX.alterFrau}); Werte und Preise aus einem Beispielangebot`, `Example: Anna Weber (${EX.alterFrau}); values and prices from a sample quote`);
/** Länder mit Kooperationsvereinbarung Bund-Land (Kinderwunsch), ausgeschrieben: kein Kürzel auf dem Bildschirm. */
export const LAND: Record<string, string> = { HB: 'Bremen', HE: 'Hessen', MV: 'Mecklenburg-Vorpommern', NI: 'Niedersachsen', RP: 'Rheinland-Pfalz', SL: 'Saarland', SN: 'Sachsen', ST: 'Sachsen-Anhalt', TH: 'Thüringen' };
export const laenderListe = (l: L) => { const n = P.kinderwunsch.laender_kooperation.map((x) => LAND[x] ?? x); return `${n.slice(0, -1).join(', ')} ${l === 'en' ? 'or' : 'oder'} ${n[n.length - 1]}`; };
export const yesNoOpts = (l: L) => [{ value: '0', label: l === 'en' ? 'No' : 'Nein' }, { value: '1', label: l === 'en' ? 'Yes' : 'Ja' }];
/** Bonusheft : 3 choix en boutons. */
export const bonusInput = (l: L) => ({ id: 'bonus', label: T(l, 'Bonusheft lückenlos geführt', 'Bonus booklet kept without a gap'), def: EX.bonus,
  options: [{ value: '0', label: T(l, 'Nein oder unter 5 Jahre', 'No, or under 5 years') }, { value: '1', label: T(l, '5 bis 9 Jahre', '5 to 9 years') }, { value: '2', label: T(l, '10 Jahre und mehr', '10 years or more') }] });
export const stufeLabel = (s: number, l: L) => [T(l, 'ohne Bonus: 60 % der Regelversorgung', 'no bonus: 60% of standard care'), T(l, 'mit Bonus: 70 % der Regelversorgung', 'with bonus: 70% of standard care'), T(l, 'mit Bonus: 75 % der Regelversorgung', 'with bonus: 75% of standard care'), T(l, 'Härtefall: 100 % der Regelversorgung', 'hardship: 100% of standard care')][s];
/** Liste de Befunde (valeur = rang dans la table KZBV 2026). */
export const befundIdx = (nr: string) => BEFUNDE.findIndex((b) => b.nr === nr);
export const befundOpts = (l: L, nrs?: string[]) => BEFUNDE.map((b, i) => ({ b, i })).filter(({ b }) => !nrs || nrs.includes(b.nr)).map(({ b, i }) => ({ value: String(i), label: `${b.nr} · ${b[l]}` }));
export const faktorInput = (l: L, def: number, max = 3.5) => ({ id: 'faktor', label: T(l, 'Steigerungsfaktor', 'Fee multiplier'), def, max, decimals: 1, unit: '×',
  help: T(l, `Steht auf Rechnung oder Kostenvoranschlag hinter jeder Nummer: von 1,0 bis ${String(max).replace('.', ',')}, üblich ${String(def).replace('.', ',')}`, `Shown on the bill or quote after each item: from 1.0 to ${max}, usually ${def}`) });
export const QUELLE_FZ = (l: L) => T(l, 'Festzuschüsse: KZBV, Abrechnungshilfe gültig ab 01.01.2026; Prozentsätze: § 55 Abs. 1 SGB V; Prüfung des Plans vor Beginn: § 87 Abs. 1a SGB V.', 'Fixed subsidies: KZBV table valid from 1 January 2026; percentages: s. 55(1) SGB V; plan checked before treatment: s. 87(1a) SGB V.');
export const QUELLE_GOZ = (l: L) => T(l, 'GOZ § 5 Abs. 1 und 2 (Punktwert 5,62421 Cent, 1,0- bis 3,5-fach, über 2,3 nur mit Begründung), GOZ Anlage 1; Rechnung und Begründung: GOZ § 10 Abs. 2 und 3; Vereinbarung: GOZ § 2 Abs. 2.', 'GOZ s. 5(1)-(2) (point value 5.62421 cents, 1.0 to 3.5 times, above 2.3 only with written reasons), GOZ Annex 1; bill and reasons: GOZ s. 10(2)-(3); agreement: GOZ s. 2(2).');
/** Étapes suivantes (trame 2026-11-27), chacune tirée d'un texte officiel lu (reports/sources-brut). */
export const pfad = (l: L, de: string, en: string) => (l === 'en' ? `/en/${en}/` : `/de/${de}/`);
/** § 87 Abs. 1a SGB V : « Der Heil- und Kostenplan ist von der Krankenkasse vor Beginn der Behandlung insgesamt zu prüfen … bewilligt … entsprechend dem … ausgewiesenen Befund. » */
export const ENSUITE_HKP = (l: L) => ({ texte: T(l, 'Lassen Sie den Heil- und Kostenplan vor Beginn der Behandlung von Ihrer Krankenkasse prüfen: sie bewilligt den Festzuschuss nach dem Befund, der im Plan steht.', 'Have your statutory insurer check the treatment and cost plan before treatment starts: it approves the subsidy for the finding stated on the plan.') });
/** GOZ § 10 Abs. 2-3 (Nummer, Steigerungssatz, Begründung über 2,3) et § 2 Abs. 2 (Vereinbarung écrite avant la prestation). */
export const ENSUITE_GOZ = (l: L) => ({ texte: T(l, 'Prüfen Sie Angebot und Rechnung: jede Leistung mit GOZ-Nummer und Faktor, über 2,3 schriftlich begründet; über 3,5 nur mit schriftlicher Vereinbarung vor der Behandlung.', 'Check the quote and the bill: each item with its GOZ number and multiplier, written reasons above 2.3; above 3.5 only with a written agreement made before treatment.') });
/** § 29 Abs. 7 SGB V : Mehrleistungen → aufklären und schriftliche oder elektronische Vereinbarung vor Beginn. */
export const KFO_MEHR = (l: L) => T(l, 'Extras über der Kassenleistung (Mehrleistungen) vereinbart die Praxis vor Beginn schriftlich oder elektronisch mit Ihnen.', 'Extras beyond the statutory treatment are agreed with you in writing or electronically before treatment starts.');
/** § 29 Abs. 3 SGB V : la caisse rembourse la part une fois le traitement achevé dans l'étendue du plan. */
export const KFO_ZURUECK = (l: L) => T(l, 'Ihren Anteil zahlt die Kasse zurück, wenn die Behandlung im Umfang des Behandlungsplans abgeschlossen ist.', 'The insurer refunds your share once treatment is completed to the extent of the treatment plan.');
/** Renvoi vers le Härtefall, avec le seuil pour une personne seule (§ 55 Abs. 2 SGB V). */
export const GO_HAERTE = (l: L, grenze: number): [string, string] => [T(l, `Geringes Einkommen (allein bis ${eur(grenze, l)} brutto im Monat)? Härtefall prüfen →`, `Low income (living alone, up to ${eur(grenze, l)} gross a month)? Check the hardship rule →`), pfad(l, 'zahnersatz-haertefall', 'dentures-hardship-rule')];
