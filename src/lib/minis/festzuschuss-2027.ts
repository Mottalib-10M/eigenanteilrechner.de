/** Festzuschuss 2027 : même plan genehmigt bis 31.12.2026 ou ab 1.1.2027 (BGBl. 2026 I Nr. 228) → écart en euros. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, pct, EX, exemple, bonusInput, befundOpts, befundIdx, ENSUITE_HKP, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ihr Plan vor und nach dem 1. Januar 2027', 'Your plan before and after 1 January 2027'), cta: '', exemple: exemple(l),
  ensuite: { texte: T(l, 'Reichen Sie den Heil- und Kostenplan früh bei Ihrer Kasse ein: maßgeblich ist der Tag, an dem sie den Festzuschuss genehmigt, nicht der Beginn der Behandlung.', 'Send the treatment and cost plan to your insurer early: what counts is the day it approves the subsidy, not the day treatment starts.') },
  inputs: [
    { id: 'befund', label: T(l, 'Befund laut Heil- und Kostenplan', 'Finding on your treatment plan'), def: befundIdx('1.1'), options: befundOpts(l) },
    { id: 'anzahl', label: T(l, 'Anzahl (Zähne, Lücken oder Kiefer)', 'Number (teeth, gaps or jaws)'), def: 1, max: 32 },
    bonusInput(l),
    { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: EX.rechnung_krone, unit: '€', max: 100000 },
  ],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    const s = v.bonus as M.Stufe, n = v.anzahl || 1;
    const alt = M.festzuschuss(b.nr, s, n), neu = M.festzuschuss(b.nr, s, n, true);
    const eAlt = M.eigenanteil(v.rechnung, alt), eNeu = M.eigenanteil(v.rechnung, neu);
    return {
      head: [T(l, 'Genehmigung ab 1.1.2027 kostet Sie mehr', 'Approval from 1 Jan 2027 costs you more'), eur(eNeu - eAlt, l)],
      rows: [
        [T(l, `Genehmigt bis 31.12.2026: Kasse zahlt (${pct(M.STUFEN[s], l)})`, `Approved by 31 Dec 2026: insurer pays (${pct(M.STUFEN[s], l)})`), eur2(Math.min(alt, v.rechnung), l)],
        [T(l, `Genehmigt ab 1.1.2027: Kasse zahlt (${pct(M.STUFEN_2027[s], l)})`, `Approved from 1 Jan 2027: insurer pays (${pct(M.STUFEN_2027[s], l)})`), eur2(Math.min(neu, v.rechnung), l)],
        [T(l, 'Ihr Eigenanteil bis 31.12.2026 / ab 1.1.2027', 'Your share by 31 Dec 2026 / from 1 Jan 2027'), `${eur(eAlt, l)} / ${eur(eNeu, l)}`],
      ],
      note: T(l, 'Ab 1.1.2027 gerechnet mit den Beträgen 2027 der Regelversorgung: Beschluss des Gemeinsamen Bundesausschusses vom 17.12.2026.', 'From 1 Jan 2027 worked out on the 2027 standard-care amounts: Federal Joint Committee decision of 17 Dec 2026.'),
      details: T(l, `Befund ${b.nr}: ${b.de}. Härtefall: weiter 100 % der Regelversorgung, ab 2027 als 50 % Festzuschuss plus 50 %.`, `Finding ${b.nr}: ${b.en}. Hardship rule: still 100% of standard care, from 2027 as a 50% subsidy plus 50%.`),
      sources: T(l, '§ 55 Abs. 1, 2 und 6 SGB V in der Fassung des GKV-Beitragssatzstabilisierungsgesetzes (BGBl. 2026 I Nr. 228, Art. 1 Nr. 22, Art. 8 Abs. 2); KZBV, Festzuschüsse ab 01.01.2026; Beträge ab 1.1.2027: Beschluss des Gemeinsamen Bundesausschusses vom 17.12.2026.', 's. 55(1), (2) and (6) SGB V as amended by the contribution stabilisation act (Federal Law Gazette 2026 I No. 228, art. 1 no. 22, art. 8(2)); KZBV fixed subsidies from 1 Jan 2026; amounts from 1 Jan 2027: Federal Joint Committee decision of 17 Dec 2026.'),
    };
  },
});
