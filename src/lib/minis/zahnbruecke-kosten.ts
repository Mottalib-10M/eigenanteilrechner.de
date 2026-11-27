import type { MiniSpec } from '../mini-types';
import { fzSpec } from './_fz';
import { T, EX, type L } from './_kit';
const NR = ['2.1', '2.2', '2.3', '2.4'];
export default (l: L): MiniSpec => fzSpec(l, {
  title: T(l, 'Eigenanteil für eine Brücke', 'Your share for a bridge'), rechnung: EX.rechnung_bruecke,
  extra: [{ id: 'fehlend', liste: true, label: T(l, 'Fehlende Zähne in der Lücke', 'Missing teeth in the gap'), def: 0, options: NR.map((_, i) => ({ value: String(i), label: String(i + 1) })) }, { id: 'verbl', label: T(l, 'Verblendungen im sichtbaren Bereich', 'Facings in the visible zone'), def: 0, max: 6 }],
  teile: (v) => [{ nr: NR[v.fehlend] ?? '2.1', anzahl: () => 1 }, { nr: '2.7', anzahl: () => v.verbl }],
  details: T(l, 'Befund 2.1 bis 2.4 nach Zahl der fehlenden Zähne, 2.7 je Verblendung im Bereich 15-25 und 34-44. Ein Implantat statt Brücke erhält denselben Festzuschuss.', 'Findings 2.1 to 2.4 by the number of missing teeth, 2.7 per facing in the 15-25 and 34-44 zone. An implant instead of a bridge receives the same subsidy.'),
});
