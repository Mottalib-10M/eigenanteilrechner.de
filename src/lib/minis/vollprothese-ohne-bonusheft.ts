/** Vollprothese : FZ 4.2/4.4 (+ 4.5, 4.9) à 60 % contre 70/75 % → écart dû au Bonusheft. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, yesNoOpts, hkpInput, QUELLE_FZ, ENSUITE_HKP, GO_HAERTE, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Vollprothese: was das fehlende Bonusheft kostet', 'Full denture: what a missing bonus booklet costs'), cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l),
  inputs: [
    { id: 'kiefer', label: T(l, 'Welcher Kiefer ist zahnlos?', 'Which jaw has no teeth?'), def: 0, options: [{ value: '0', label: T(l, 'Oberkiefer', 'upper jaw') }, { value: '1', label: T(l, 'Unterkiefer', 'lower jaw') }, { value: '2', label: T(l, 'beide', 'both') }] },
    { id: 'metall', label: T(l, 'Steht eine Metallbasis im Plan?', 'Is a metal base on the plan?'), def: 0, options: yesNoOpts(l) },
    hkpInput(l),
    { id: 'rechnung', label: T(l, 'Gesamtbetrag des Plans', 'Total of the plan'), def: EX.rechnung_voll, unit: '€', max: 50000 },
  ],
  run: (v) => {
    const neu = v.hkp === 1, P27 = M.STUFEN_2027.map((x) => `${Math.round(x * 100)} %`), Pn = (i: number) => neu ? P27[i] : ['60 %', '70 %', '75 %'][i];
    const teile = (s: M.Stufe) => {
      const ok = v.kiefer !== 1 ? M.festzuschuss('4.2', s, 1, neu) : 0, uk = v.kiefer !== 0 ? M.festzuschuss('4.4', s, 1, neu) : 0;
      const n = v.kiefer === 2 ? 2 : 1;
      return ok + uk + (v.metall ? M.festzuschuss('4.5', s, n, neu) : 0);
    };
    const [f60, f70, f75, f100] = [0, 1, 2, 3].map((s) => Math.round(teile(s as M.Stufe) * 100) / 100);
    return {
      head: [T(l, 'Ohne Bonusheft zahlen Sie', 'Without a bonus booklet you pay'), eur(M.eigenanteil(v.rechnung, f60), l)],
      rows: [[T(l, `Festzuschuss ${Pn(0)}`, `Subsidy ${Pn(0).replace(' ', '')}`), eur2(f60, l)], [T(l, `Mit 5 Jahren Bonusheft (${Pn(1)})`, `With 5 years of bonus booklet (${Pn(1).replace(' ', '')})`), `${eur(M.eigenanteil(v.rechnung, f70), l)} · ${T(l, 'Sie sparen', 'you save')} ${eur(f70 - f60, l)}`], [T(l, `Mit 10 Jahren (${Pn(2)})`, `With 10 years (${Pn(2).replace(' ', '')})`), `${eur(M.eigenanteil(v.rechnung, f75), l)} · ${T(l, 'Sie sparen', 'you save')} ${eur(f75 - f60, l)}`], [T(l, 'Bei geringem Einkommen (Härtefall)', 'On a low income (hardship rule)'), eur(M.eigenanteil(v.rechnung, f100), l)]],
      note: T(l, `Härtefall: Bei geringem Einkommen (allein bis ${eur(M.haertefallGrenze(0), l)} brutto im Monat) oder mit Bürgergeld zahlt die Kasse die Regelversorgung ganz; Ihnen blieben dann ${eur(M.eigenanteil(v.rechnung, f100), l)}.`, `Hardship rule: on a low income (living alone, up to ${eur(M.haertefallGrenze(0), l)} gross a month) or on citizen’s income, the insurer pays standard care in full; you would then pay ${eur(M.eigenanteil(v.rechnung, f100), l)}.`),
      go: GO_HAERTE(l, M.haertefallGrenze(0)),
      details: T(l, 'Befund 4.2 (Oberkiefer) und 4.4 (Unterkiefer), 4.5 je Kiefer bei Metallbasis. Nicht eingerechnet: Befund 4.9, der nur hinzukommt, wenn die Lage der Kiefer schwierig zu bestimmen ist; steht er in Ihrem Plan, erhöht er den Zuschuss. Wer zahnlos ist, braucht für den Bonus trotzdem die jährliche Untersuchung.', 'Findings 4.2 (upper) and 4.4 (lower), 4.5 per jaw with a metal base. Not included: finding 4.9, added only when the jaw relation is hard to determine; if it is on your plan, it raises the subsidy. Even without teeth, the bonus needs the yearly check-up.'),
      sources: QUELLE_FZ(l),
    };
  },
});
