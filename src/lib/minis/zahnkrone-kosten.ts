import type { MiniSpec } from '../mini-types';
import { fzSpec } from './_fz';
import { T, EX, yesNoOpts, type L } from './_kit';
export default (l: L): MiniSpec => fzSpec(l, {
  title: T(l, 'Eigenanteil für eine Krone', 'Your share for one crown'), rechnung: EX.rechnung_krone,
  extra: [{ id: 'zahl', label: T(l, 'Kronen', 'Crowns'), def: 1, max: 28 }, { id: 'verbl', label: T(l, 'Im sichtbaren Bereich (15-25, 34-44)?', 'In the visible zone (15-25, 34-44)?'), def: 0, options: yesNoOpts(l) }],
  teile: (v) => [{ nr: '1.1', anzahl: () => v.zahl }, { nr: '1.3', anzahl: () => (v.verbl ? v.zahl : 0) }],
  details: T(l, 'Befund 1.1 je Krone, im sichtbaren Bereich zusätzlich 1.3 für die zahnfarbene Verblendung. Eine Vollkeramikkrone erhält denselben Festzuschuss; der Rest ist Ihr Anteil.', 'Finding 1.1 per crown, plus 1.3 for a tooth-coloured facing in the visible zone. A full-ceramic crown receives the same subsidy; the rest is your share.'),
});
