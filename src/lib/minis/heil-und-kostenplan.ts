/** HKP : Gesamtbetrag et Festzuschuss du plan → Eigenanteil et écart avec le FZ attendu pour le Befund. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, bonusInput, hkpInput, befundOpts, befundIdx, ENSUITE_HKP, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihren Heil- und Kostenplan nachrechnen', 'Check your treatment and cost plan'), cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l),
  inputs: [
    { id: 'gesamt', label: T(l, 'Gesamtsumme des Plans', 'Grand total of the plan'), def: EX.rechnung_krone, unit: '€', max: 100000 },
    { id: 'fzplan', label: T(l, 'Festzuschuss laut Plan', 'Subsidy shown on the plan'), def: M.festzuschuss('1.1', 2), decimals: 2, unit: '€', max: 50000 },
    { id: 'befund', label: T(l, 'Hauptbefund', 'Main finding'), def: befundIdx('1.1'), options: befundOpts(l) },
    { id: 'anzahl', label: T(l, 'Anzahl', 'Number'), def: 1, max: 32 },
    bonusInput(l),
    hkpInput(l),
  ],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    const erw = M.festzuschuss(b.nr, v.bonus as M.Stufe, v.anzahl || 1, v.hkp === 1);
    const diff = Math.round((v.fzplan - erw) * 100) / 100;
    return {
      head: [T(l, 'Ihr Eigenanteil laut Plan', 'Your share according to the plan'), eur(M.eigenanteil(v.gesamt, v.fzplan), l)],
      rows: [[T(l, 'Festzuschuss erwartet für diesen Befund', 'Subsidy expected for this finding'), eur2(erw, l)], [T(l, 'Abweichung zum Plan', 'Difference from the plan'), eur2(diff, l)]],
      alert: Math.abs(diff) > 0.05 ? T(l, 'Der Plan weicht ab: weitere Befunde im Plan? Bonus eingetragen? Fragen Sie die Praxis oder die Kasse.', 'The plan differs: more findings on it? Bonus entered? Ask the practice or the insurer.') : undefined,
      details: T(l, 'Der Plan nennt alle Befunde mit Nummer; die Kasse trägt den Festzuschuss ein und genehmigt ihn vor Behandlungsbeginn. Mehrere Befunde zählen zusammen.', 'The plan lists every finding by number; the insurer enters and approves the subsidy before treatment starts. Several findings add up.'),
      sources: T(l, '§ 55 und § 87 Abs. 1a SGB V; KZBV, Festzuschüsse ab 01.01.2026; ab 1.1.2027 genehmigte Pläne: 50, 60 oder 65 % (BGBl. 2026 I Nr. 228), Beträge 2027 nach Beschluss des Gemeinsamen Bundesausschusses vom 17.12.2026.', 'ss. 55 and 87(1a) SGB V; KZBV fixed subsidies from 1 January 2026; plans approved from 1 January 2027: 50, 60 or 65% (Federal Law Gazette 2026 I No. 228), 2027 amounts as set by the Federal Joint Committee on 17 Dec 2026.'),
    };
  },
});
