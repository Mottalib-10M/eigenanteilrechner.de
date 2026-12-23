/** Härtefall et gleitende Härtefallregelung, 2026 et 2027 (HKP bewilligt ab 1.1.2027 : 50 % + 50 %). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, P, EX, exemple, bonusInput, befundOpts, befundIdx, ENSUITE_HKP, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Haben Sie Anspruch auf den Härtefall?', 'Do you qualify for the hardship rule?'), cta: '', exemple: exemple(l), sansEnsuite: 'étape propre à chaque réponse (out.ensuite)',
  inputs: [
    { id: 'einkommen', label: T(l, 'Bruttoeinnahmen des Haushalts im Monat', 'Household gross income per month'), def: EX.einkommen, unit: '€', max: 50000 },
    { id: 'ang', label: T(l, 'Angehörige, die mit Ihnen im Haushalt leben', 'Relatives living in your household'), def: EX.angehoerige, max: 10 },
    { id: 'leistung', label: T(l, 'Beziehen Sie Bürgergeld, Grundsicherung, Sozialhilfe oder BAföG?', 'Do you receive citizen’s income (Bürgergeld), basic income support, social assistance or BAföG?'), def: 0,
      // Choix qui renverse la réponse : boutons sans valeur d'avance (éditeur, 27/11) ; 1 = Nein, 2 = Ja.
      choisir: T(l, 'Bitte zuerst Ja oder Nein wählen: Bürgergeld, Grundsicherung, Sozialhilfe oder BAföG?', 'Please choose Yes or No first: citizen’s income, basic income support, social assistance or BAföG?'),
      options: [{ value: '1', label: T(l, 'Nein', 'No') }, { value: '2', label: T(l, 'Ja', 'Yes') }] },
    { id: 'jahr', liste: true, label: T(l, 'Heil- und Kostenplan genehmigt', 'Treatment plan approved'), def: 2026, defDepuis: { date: '2027-01-01', def: 2027 }, options: [{ value: '2026', label: T(l, 'bis 31.12.2026', 'by 31 Dec 2026') }, { value: '2027', label: T(l, 'ab 1.1.2027', 'from 1 Jan 2027') }] },
    { id: 'befund', label: T(l, 'Befund laut Heil- und Kostenplan', 'Finding on your treatment plan'), def: befundIdx('1.1'), options: befundOpts(l), decisif: true, help: T(l, 'Steht im Plan neben dem Zahn, zum Beispiel 4.2 für einen zahnlosen Oberkiefer', 'Shown on the plan next to the tooth, for example 4.2 for an upper jaw with no teeth') },
    { ...bonusInput(l), decisif: true },
    { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: EX.rechnung_krone, unit: '€', max: 100000, decisif: true },
  ],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    const jahr = (v.jahr === 2027 ? '2027' : '2026') as M.Jahr;
    const r = M.haertefall({ einkommen: v.einkommen, angehoerige: v.ang, leistung: v.leistung === 2, nr: b.nr, anzahl: 1, rechnung: v.rechnung, stufe: v.bonus as M.Stufe, jahr });
    const art = r.art === 'voll' ? T(l, 'Ja: Regelversorgung ganz bezahlt', 'Yes: standard care paid in full') : r.art === 'gleitend' ? T(l, 'Teilweise (gleitend)', 'Partly (sliding scale)') : T(l, 'Nein', 'No');
    return {
      verdict: true,
      reponse: `${T(l, 'Härtefall', 'Hardship rule')}: ${art}`,
      head: [T(l, 'Ihre Einkommensgrenze', 'Your income limit'), eur2(r.grenze, l)],
      rows: [[T(l, 'Kasse zahlt', 'Insurer pays'), eur2(r.kasse, l)], [T(l, 'Davon mehr als der normale Zuschuss', 'Of which above the normal subsidy'), eur2(r.zusatz, l)], [T(l, 'Sie zahlen', 'You pay'), eur(r.eigen, l)]],
      // § 55 Abs. 4 SGB V : au-delà de la Regelversorgung, « die Mehrkosten … selbst zu tragen ».
      note: r.art === 'voll' && r.eigen > 0 ? T(l, `Die Kasse zahlt die Regelversorgung ganz. Die ${eur(r.eigen, l)} sind, was Ihr Plan darüber hinaus kostet: diese Mehrkosten tragen Sie selbst.`, `The insurer pays standard care in full. The ${eur(r.eigen, l)} is what your plan costs beyond it: you bear these extra costs yourself.`) : undefined,
      ensuite: r.art === 'kein' ? ENSUITE_HKP(l) : { texte: T(l, 'Lassen Sie den Heil- und Kostenplan vor Beginn der Behandlung von Ihrer Krankenkasse prüfen: sie bewilligt den Festzuschuss nach dem Befund im Plan, bei Ihrem Einkommen nach der Härtefallregel.', 'Have your statutory insurer check the treatment and cost plan before treatment starts: it approves the subsidy for the finding on the plan, at your income under the hardship rule.') },
      alert: [r.art === 'gleitend' ? T(l, 'Knapp über der Grenze: Schätzung nach dem Gesetzestext. Den genauen Betrag setzt Ihre Kasse im Bescheid fest.', 'Just above the limit: an estimate from the wording of the law. Your insurer sets the exact amount in its decision.') : ''].filter(Boolean).join(' ') || undefined,
      details: T(l, `Grenze: 40 % der Bezugsgröße, eines amtlichen Durchschnittswerts (2026: ${eur(P.haertefall.bezugsgroesse['2026'].monat, l)} im Monat), plus 15 % für den ersten und 10 % für jeden weiteren Angehörigen im Haushalt. Liegt Ihr Einkommen knapp darüber, zahlt die Kasse einen Teil dazu: den Festzuschuss ohne Bonus, vermindert um das Dreifache des Betrags über der Grenze. Im vollen Härtefall gibt es 100 % der Regelversorgung, höchstens die tatsächlichen Kosten: bei Plänen bis 31.12.2026 60 % Festzuschuss plus 40 %, bei Plänen ab 1.1.2027 50 % plus 50 %.`, `Limit: 40% of the reference value, an official average figure (2026: ${eur(P.haertefall.bezugsgroesse['2026'].monat, l)} a month), plus 15% for the first and 10% for each further relative in the household. If your income is just above it, the insurer adds part: the no-bonus subsidy reduced by three times the amount over the limit. In full hardship you receive 100% of standard care, never more than the actual cost: for plans approved by 31 Dec 2026 a 60% subsidy plus 40%, from 1 Jan 2027 50% plus 50%.`),
      sources: T(l, '§ 55 Abs. 2 bis 4 und § 87 Abs. 1a SGB V; § 18 SGB IV; SVBezGrV 2026 (3.955 €); Bezugsgröße 2027 (4.130 €): Bundesrat-Drucksache 576/26 (Beschluss) vom 20.11.2026; ab 1.1.2027: BGBl. 2026 I Nr. 228.', 's. 55(2)-(4) and s. 87(1a) SGB V; s. 18 SGB IV; 2026 ordinance (€3,955); 2027 reference value (€4,130): approved by the Bundesrat on 20 Nov 2026 (printed paper 576/26); from 1 Jan 2027: Federal Law Gazette 2026 I No. 228.'),
    };
  },
});
