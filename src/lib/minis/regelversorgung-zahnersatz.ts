/** Regelversorgung : les 4 montants d'un Befund 2026. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur2, exemple, befundOpts, befundIdx, QUELLE_FZ, ENSUITE_HKP, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Festzuschuss Ihres Befunds 2026', 'Subsidy for your finding in 2026'), cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l), 
  inputs: [{ id: 'befund', label: T(l, 'Befund', 'Finding'), def: befundIdx('1.1'), options: befundOpts(l) }],
  run: (v) => {
    const b = M.BEFUNDE[v.befund] ?? M.BEFUNDE[0];
    return {
      head: [T(l, 'Regelversorgung (100 %)', 'Standard care (100%)'), eur2(b.eur[3], l)],
      rows: [[T(l, 'Ohne Bonus (60 %)', 'No bonus (60%)'), eur2(b.eur[0], l)], [T(l, 'Bonus 5 Jahre (70 %)', 'Bonus 5 years (70%)'), eur2(b.eur[1], l)], [T(l, 'Bonus 10 Jahre (75 %)', 'Bonus 10 years (75%)'), eur2(b.eur[2], l)]],
      details: `${b.nr} · ${b[l]}`,
      sources: QUELLE_FZ(l),
    };
  },
});
