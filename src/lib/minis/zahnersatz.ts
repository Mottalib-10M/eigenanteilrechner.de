/** Accueil : Eigenanteil Zahnersatz pour un Befund (§ 55 SGB V, KZBV 2026). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, bonusInput, hkpInput, befundOpts, befundIdx, stufeLabel, QUELLE_FZ, ENSUITE_HKP, pfad, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr Eigenanteil beim Zahnersatz', 'Your share for dentures and crowns'), cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l),
  inputs: [
    { id: 'befund', label: T(l, 'Befund laut Heil- und Kostenplan', 'Finding on your treatment plan'), def: befundIdx('1.1'), options: befundOpts(l), help: T(l, 'Die Nummer steht in Ihrem Plan neben jedem Zahn, zum Beispiel Befund 1.1 für eine Krone. Hier zählt ein Befund: stehen mehrere im Plan (Brücke, Verblendung vorne), führt der Link unter dem Ergebnis zum passenden Rechner', 'The number is on your plan next to each tooth, for example finding 1.1 for a crown. This counts one finding: if your plan lists several (bridge, facing at the front), the link below the result leads to the right calculator') },
    { id: 'anzahl', label: T(l, 'Anzahl (Zähne, Lücken oder Kiefer)', 'Number (teeth, gaps or jaws)'), def: 1, max: 32 },
    bonusInput(l),
    hkpInput(l),
    { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: EX.rechnung_krone, unit: '€', max: 100000 },
  ],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    const s = v.bonus as M.Stufe, neu = v.hkp === 1;
    const fz = M.festzuschuss(b.nr, s, v.anzahl || 1, neu);
    const eigen = M.eigenanteil(v.rechnung, fz);
    return {
      head: [T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(eigen, l)],
      rows: [[T(l, 'Festzuschuss der Kasse', 'Insurer’s fixed subsidy'), `${eur2(Math.min(fz, v.rechnung), l)} (${stufeLabel(s, l, neu)})`], [T(l, 'Ohne Bonusheft wären es', 'Without a bonus booklet it would be'), eur(M.eigenanteil(v.rechnung, M.festzuschuss(b.nr, 0, v.anzahl || 1, neu)), l)], [T(l, 'Im Härtefall (100 %)', 'Under the hardship rule (100%)'), eur(M.eigenanteil(v.rechnung, M.festzuschuss(b.nr, 3, v.anzahl || 1)), l)]],
      // Testeurs du 26/11 : un seul Befund, faux sans avertissement pour un pont ou une couronne de devant.
      note: T(l, 'Gerechnet ist nur dieser eine Befund. Weitere Befunde im Plan (etwa 1.3 für die Verblendung vorne, 2.7 bei einer Brücke) kommen hinzu.', 'Only this one finding is counted. Further findings on the plan (such as 1.3 for a front facing, 2.7 for a bridge) are added on top.'),
      go: b.nr.startsWith('1.') ? [T(l, 'Krone, auch vorne mit Verblendung: Kronen-Rechner →', 'Crown, including a front facing: crown calculator →'), pfad(l, 'zahnkrone-kosten', 'dental-crown-cost')]
        : b.nr.startsWith('2.') ? [T(l, 'Brücke mit Verblendungen: Brücken-Rechner →', 'Bridge with facings: bridge calculator →'), pfad(l, 'zahnbruecke-kosten', 'dental-bridge-cost')]
        : [T(l, 'Mehrere Befunde: Heil- und Kostenplan nachrechnen →', 'Several findings: check your treatment plan →'), pfad(l, 'heil-und-kostenplan', 'treatment-cost-plan')],
      alert: v.rechnung < fz ? T(l, 'Der Plan liegt unter dem Festzuschuss: die Kasse zahlt höchstens die tatsächlichen Kosten.', 'The plan is below the subsidy: the insurer pays at most the actual cost.') : undefined,
      details: T(l, `Befund ${b.nr}: ${b.de}. Der Festzuschuss hängt vom Befund ab, nicht von der gewählten Versorgung: wer Keramik, Gold oder ein Implantat wählt, bekommt denselben Betrag.`, `Finding ${b.nr}: ${b.en}. The subsidy depends on the finding, not on the work you choose: ceramic, gold or an implant all receive the same amount.`),
      sources: QUELLE_FZ(l),
    };
  },
});
