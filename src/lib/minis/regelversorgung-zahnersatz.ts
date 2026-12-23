/** Regelversorgung : les 4 montants d'un Befund 2026, ou ceux de 2027 (G-BA, 17.12.2026) pour un HKP bewilligt ab 1.1.2027. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur2, pct, exemple, hkpInput, befundOpts, befundIdx, QUELLE_FZ, ENSUITE_HKP, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Festzuschuss Ihres Befunds', 'Subsidy for your finding'), cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l), 
  inputs: [{ id: 'befund', label: T(l, 'Befund', 'Finding'), def: befundIdx('1.1'), options: befundOpts(l) }, hkpInput(l)],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0], neu = v.hkp === 1;
    return {
      head: [T(l, 'Regelversorgung (100 %)', 'Standard care (100%)'), eur2(M.festzuschuss(b.nr, 3, 1, neu), l)],
      rows: ([[T(l, 'Ohne Bonus', 'No bonus'), 0], [T(l, 'Bonus 5 Jahre', 'Bonus 5 years'), 1], [T(l, 'Bonus 10 Jahre', 'Bonus 10 years'), 2]] as const).map(([t, s]): [string, string] =>
        [`${t} (${pct((neu ? M.STUFEN_2027 : M.STUFEN)[s], l)})`, eur2(M.festzuschuss(b.nr, s, 1, neu), l)]),
      details: `${b.nr} · ${b[l]}`,
      sources: QUELLE_FZ(l),
    };
  },
});
