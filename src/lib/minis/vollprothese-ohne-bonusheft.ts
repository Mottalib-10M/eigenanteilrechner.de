/** Vollprothese : FZ 4.2/4.4 (+ 4.5, 4.9) à 60 % contre 70/75 % → écart dû au Bonusheft. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, yesNoOpts, QUELLE_FZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Vollprothese: was das fehlende Bonusheft kostet', 'Full denture: what a missing bonus booklet costs'), cta: '', exemple: exemple(l),
  inputs: [
    { id: 'kiefer', label: T(l, 'Zahnlos', 'Toothless'), def: 0, options: [{ value: '0', label: T(l, 'Oberkiefer', 'upper jaw') }, { value: '1', label: T(l, 'Unterkiefer', 'lower jaw') }, { value: '2', label: T(l, 'beide', 'both') }] },
    { id: 'metall', label: T(l, 'Metallbasis nötig?', 'Metal base needed?'), def: 0, options: yesNoOpts(l) },
    { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: EX.rechnung_voll, unit: '€', max: 50000 },
  ],
  run: (v) => {
    const teile = (s: M.Stufe) => {
      const ok = v.kiefer !== 1 ? M.festzuschuss('4.2', s) : 0, uk = v.kiefer !== 0 ? M.festzuschuss('4.4', s) : 0;
      const n = v.kiefer === 2 ? 2 : 1;
      return ok + uk + (v.metall ? M.festzuschuss('4.5', s, n) : 0) + (v.kiefer === 2 ? M.festzuschuss('4.9', s) : 0);
    };
    const [f60, f70, f75] = [0, 1, 2].map((s) => Math.round(teile(s as M.Stufe) * 100) / 100);
    return {
      head: [T(l, 'Ohne Bonusheft zahlen Sie', 'Without a bonus booklet you pay'), eur(M.eigenanteil(v.rechnung, f60), l)],
      rows: [[T(l, 'Festzuschuss 60 %', 'Subsidy 60%'), eur2(f60, l)], [T(l, 'Mit 5 Jahren Bonusheft (70 %)', 'With 5 years of bonus booklet (70%)'), `${eur(M.eigenanteil(v.rechnung, f70), l)} · ${T(l, 'Sie sparen', 'you save')} ${eur(f70 - f60, l)}`], [T(l, 'Mit 10 Jahren (75 %)', 'With 10 years (75%)'), `${eur(M.eigenanteil(v.rechnung, f75), l)} · ${T(l, 'Sie sparen', 'you save')} ${eur(f75 - f60, l)}`]],
      details: T(l, 'Befund 4.2 (Oberkiefer) und 4.4 (Unterkiefer), 4.5 je Kiefer bei Metallbasis, 4.9 bei Vollprothesen in beiden Kiefern mit Stützstiftregistrierung. Wer zahnlos ist, braucht für den Bonus trotzdem die jährliche Untersuchung.', 'Findings 4.2 (upper) and 4.4 (lower), 4.5 per jaw with a metal base, 4.9 for full dentures in both jaws with bearing-point registration. Even without teeth, the bonus needs the yearly check-up.'),
      sources: QUELLE_FZ(l),
    };
  },
});
