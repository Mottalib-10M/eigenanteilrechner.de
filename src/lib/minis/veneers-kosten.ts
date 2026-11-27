/** Veneers : GOZ 2220 + 2197 × nombre × facteur + Labor tapé ; GKV 0. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, faktorInput, QUELLE_GOZ, ENSUITE_GOZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Preis Ihrer Veneers', 'Price of your veneers'), cta: '', exemple: exemple(l), ensuite: ENSUITE_GOZ(l),
  inputs: [
    { id: 'n', label: T(l, 'Anzahl Veneers', 'Number of veneers'), def: EX.veneers, max: 20 },
    faktorInput(l, EX.faktorZ),
    { id: 'labor', label: T(l, 'Labor je Veneer laut Angebot', 'Lab cost per veneer from your quote'), def: EX.labor_veneer, unit: '€', max: 5000 },
  ],
  run: (v) => {
    const hon = M.goz('2220', v.faktor, v.n) + M.goz('2197', v.faktor, v.n);
    const total = Math.round((hon + v.labor * v.n) * 100) / 100;
    return {
      head: [T(l, 'Gesamtpreis', 'Total price'), eur(total, l)],
      rows: [[T(l, 'Honorar (GOZ 2220 + 2197)', 'Fee (GOZ 2220 + 2197)'), eur2(Math.round(hon * 100) / 100, l)], [T(l, 'Labor', 'Lab'), eur(v.labor * v.n, l)], [T(l, 'Je Veneer', 'Per veneer'), eur(v.n ? total / v.n : 0, l)], [T(l, 'Kasse zahlt', 'Insurer pays'), eur(0, l)]],
      details: T(l, 'Ein Veneer aus ästhetischen Gründen ist keine Kassenleistung. Ersetzt es eine notwendige Krone im sichtbaren Bereich, gibt es den Festzuschuss des Befunds.', 'A veneer for looks is not a statutory benefit. Where it replaces a necessary crown in the visible zone, the subsidy for that finding applies.'),
      sources: QUELLE_GOZ(l),
    };
  },
});
