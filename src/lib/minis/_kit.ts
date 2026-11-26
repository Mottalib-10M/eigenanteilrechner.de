/** Petits outils communs aux mini-simulateurs (fichier ignoré par le registre : préfixe « _ »). */
import { formatMoney, formatPercent, formatNumber } from '../format';
import { P } from '../engine/params';
import { BEFUNDE } from '../engine/index';
export type L = 'de' | 'en';
export const T = <A>(l: L, de: A, en: A) => (l === 'en' ? en : de);
export const eur = (x: number, l: L, d = 0) => formatMoney(x, d, l);
/** Montant officiel au cent (Festzuschuss, honoraire GOZ/GOÄ) : les centimes font partie du montant légal. */
export const eur2 = (x: number, l: L) => formatMoney(x, Number.isInteger(x) ? 0 : 2, l);
export const pct = (x: number, l: L, d = 0) => formatPercent(x, d, l);
export const num = (x: number, l: L, d = 0) => formatNumber(x, d, l);
export const EX = P.exemple.valeurs;
export const exemple = (l: L) => P.exemple.description[l];
export const yesNoOpts = (l: L) => [{ value: '0', label: l === 'en' ? 'No' : 'Nein' }, { value: '1', label: l === 'en' ? 'Yes' : 'Ja' }];
/** Bonusheft : 3 choix en boutons. */
export const bonusInput = (l: L) => ({ id: 'bonus', label: T(l, 'Bonusheft lückenlos geführt', 'Bonus booklet kept without a gap'), def: EX.bonus,
  options: [{ value: '0', label: T(l, 'Nein oder unter 5 Jahre', 'No, or under 5 years') }, { value: '1', label: T(l, '5 bis 9 Jahre', '5 to 9 years') }, { value: '2', label: T(l, '10 Jahre und mehr', '10 years or more') }] });
export const stufeLabel = (s: number, l: L) => [T(l, 'ohne Bonus, 60 %', 'no bonus, 60%'), T(l, 'Bonus 70 %', 'bonus 70%'), T(l, 'Bonus 75 %', 'bonus 75%'), T(l, 'Härtefall 100 %', 'hardship 100%')][s];
/** Liste de Befunde (valeur = rang dans la table KZBV 2026). */
export const befundIdx = (nr: string) => BEFUNDE.findIndex((b) => b.nr === nr);
export const befundOpts = (l: L, nrs?: string[]) => BEFUNDE.map((b, i) => ({ b, i })).filter(({ b }) => !nrs || nrs.includes(b.nr)).map(({ b, i }) => ({ value: String(i), label: `${b.nr} · ${b[l]}` }));
export const faktorInput = (l: L, def: number, max = 3.5) => ({ id: 'faktor', label: T(l, 'Steigerungsfaktor', 'Fee multiplier'), def, max, decimals: 1, unit: '×',
  help: T(l, `1,0 bis ${String(max).replace('.', ',')}; der Betrag ändert sich proportional`, `1.0 to ${max}; the amount scales with it`) });
export const QUELLE_FZ = (l: L) => T(l, 'Festzuschüsse: KZBV, Abrechnungshilfe gültig ab 01.01.2026; Prozentsätze: § 55 Abs. 1 SGB V.', 'Fixed subsidies: KZBV table valid from 1 January 2026; percentages: s. 55(1) SGB V.');
export const QUELLE_GOZ = (l: L) => T(l, 'GOZ § 5 Abs. 1 und 2 (Punktwert 5,62421 Cent, 1,0- bis 3,5-fach, über 2,3 nur mit Begründung), GOZ Anlage 1.', 'GOZ s. 5(1)-(2) (point value 5.62421 cents, 1.0 to 3.5 times, above 2.3 only with written reasons), GOZ Annex 1.');
