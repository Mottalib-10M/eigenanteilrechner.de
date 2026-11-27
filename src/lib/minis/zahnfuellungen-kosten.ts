/** Plombage : GOZ 2050 (plastique) / 2060-2120 (composite adhésif) selon les faces. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur2, EX, exemple, faktorInput, QUELLE_GOZ, type L } from './_kit';
const KOMP = ['2060', '2080', '2100', '2120'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Kompositfüllung privat', 'Composite filling, private fee'), cta: '', exemple: exemple(l), ensuite: { texte: T(l, 'Wählen Sie eine aufwendigere Füllung als die Kassenfüllung, treffen Sie vor Beginn eine schriftliche Vereinbarung mit der Praxis; die Kasse rechnet die vergleichbare preisgünstigste Füllung ab, die Mehrkosten tragen Sie.', 'If you choose a more elaborate filling than the statutory one, a written agreement with the practice is made before treatment; the insurer pays for the comparable lowest-cost filling and you bear the extra cost.') },
  inputs: [
    { id: 'fl', liste: true, label: T(l, 'Flächen der Füllung', 'Surfaces filled'), def: EX.flaechen - 1, options: [{ value: '0', label: '1' }, { value: '1', label: '2' }, { value: '2', label: '3' }, { value: '3', label: T(l, 'mehr als 3', 'more than 3') }] },
    faktorInput(l, EX.faktorZ),
  ],
  run: (v) => {
    const nr = KOMP[v.fl] ?? '2080';
    const k = M.goz(nr, v.faktor);
    return {
      head: [T(l, 'Honorar je Zahn', 'Fee per tooth'), eur2(k, l)],
      rows: [[`GOZ ${nr}`, eur2(k, l)], [T(l, 'Beim 3,5-fachen Satz', 'At the 3.5 multiplier'), eur2(M.goz(nr, 3.5), l)], [T(l, 'Einfache plastische Füllung, einflächig (2050)', 'Plain plastic filling, one surface (2050)'), eur2(M.goz('2050', v.faktor), l)]],
      details: T(l, 'Gesetzlich Versicherte: die Kasse rechnet die vergleichbare preisgünstigste plastische Füllung ab; wählen Sie mehr, zahlen Sie nur den Unterschied, nach schriftlicher Vereinbarung vor der Behandlung.', 'Statutory patients: the insurer pays the comparable cheapest plastic filling; if you choose more, you pay only the difference, under a written agreement made before treatment.'),
      sources: `${QUELLE_GOZ(l)} ${T(l, '§ 28 Abs. 2 Satz 2 bis 5 SGB V.', 's. 28(2) sentences 2-5 SGB V.')}`,
    };
  },
});
