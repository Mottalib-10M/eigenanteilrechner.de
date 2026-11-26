/** Härtefall et gleitende Härtefallregelung, 2026 et 2027 (projet). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, P, EX, exemple, yesNoOpts, bonusInput, befundOpts, befundIdx, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Haben Sie Anspruch auf den Härtefall?', 'Do you qualify for the hardship rule?'), cta: '', exemple: exemple(l),
  inputs: [
    { id: 'einkommen', label: T(l, 'Bruttoeinnahmen des Haushalts im Monat', 'Household gross income per month'), def: EX.einkommen, unit: '€', max: 50000 },
    { id: 'ang', label: T(l, 'Angehörige, die mit Ihnen im Haushalt leben', 'Relatives living in your household'), def: EX.angehoerige, max: 10 },
    { id: 'leistung', label: T(l, 'Beziehen Sie Bürgergeld, Grundsicherung, Sozialhilfe oder BAföG?', 'Do you receive citizen’s income (Bürgergeld), basic income support, social assistance or BAföG?'), def: 0, options: yesNoOpts(l) },
    { id: 'jahr', label: T(l, 'Behandlungsjahr', 'Year of treatment'), def: 2026, options: [{ value: '2026', label: '2026' }, { value: '2027', label: T(l, '2027 (voraussichtlich)', '2027 (expected)') }] },
    { id: 'befund', label: T(l, 'Befund', 'Finding'), def: befundIdx('1.1'), options: befundOpts(l), avance: true },
    { ...bonusInput(l), avance: true },
    { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: EX.rechnung_krone, unit: '€', max: 100000, avance: true },
  ],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    const jahr = (v.jahr === 2027 ? '2027' : '2026') as M.Jahr;
    const r = M.haertefall({ einkommen: v.einkommen, angehoerige: v.ang, leistung: !!v.leistung, nr: b.nr, anzahl: 1, rechnung: v.rechnung, stufe: v.bonus as M.Stufe, jahr });
    const art = r.art === 'voll' ? T(l, 'Ja: Regelversorgung ganz bezahlt', 'Yes: standard care paid in full') : r.art === 'gleitend' ? T(l, 'Teilweise (gleitend)', 'Partly (sliding scale)') : T(l, 'Nein', 'No');
    return {
      verdict: true,
      head: [T(l, 'Härtefall', 'Hardship rule'), art],
      rows: [[T(l, 'Ihre Einkommensgrenze', 'Your income limit'), eur2(r.grenze, l)], [T(l, 'Kasse zahlt', 'Insurer pays'), eur2(r.kasse, l)], [T(l, 'Davon mehr als der normale Zuschuss', 'Of which above the normal subsidy'), eur2(r.zusatz, l)], [T(l, 'Sie zahlen', 'You pay'), eur(r.eigen, l)]],
      alert: [M.bezugsgroesseEntwurf(jahr) ? T(l, '2027: Grenze aus dem Regierungsentwurf, Zustimmung des Bundesrats steht aus.', '2027: limit from the government draft; Bundesrat approval is pending.') : '', r.art === 'gleitend' ? T(l, 'Knapp über der Grenze: Schätzung nach dem Gesetzestext. Den genauen Betrag setzt Ihre Kasse im Bescheid fest.', 'Just above the limit: an estimate from the wording of the law. Your insurer sets the exact amount in its decision.') : ''].filter(Boolean).join(' ') || undefined,
      details: T(l, `Grenze: 40 % der Bezugsgröße, eines amtlichen Durchschnittswerts (2026: ${eur(P.haertefall.bezugsgroesse['2026'].monat, l)} im Monat), plus 15 % für den ersten und 10 % für jeden weiteren Angehörigen im Haushalt. Liegt Ihr Einkommen knapp darüber, zahlt die Kasse einen Teil dazu: den Festzuschuss ohne Bonus, vermindert um das Dreifache des Betrags über der Grenze. Im vollen Härtefall gibt es 100 % der Regelversorgung, höchstens die tatsächlichen Kosten.`, `Limit: 40% of the reference value, an official average figure (2026: ${eur(P.haertefall.bezugsgroesse['2026'].monat, l)} a month), plus 15% for the first and 10% for each further relative in the household. If your income is just above it, the insurer adds part: the no-bonus subsidy reduced by three times the amount over the limit. In full hardship you receive 100% of standard care, never more than the actual cost.`),
      sources: T(l, '§ 55 Abs. 2 und 3 SGB V; § 18 SGB IV; SVBezGrV 2026 (3.955 €); BMAS-Entwurf 2027 (4.130 €).', 's. 55(2)-(3) SGB V; s. 18 SGB IV; 2026 ordinance (€3,955); 2027 government draft (€4,130).'),
    };
  },
});
