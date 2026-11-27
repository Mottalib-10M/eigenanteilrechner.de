import type { MiniSpec } from '../mini-types';
import { fzSpec } from './_fz';
import { T, EX, yesNoOpts, type L } from './_kit';
export default (l: L): MiniSpec => fzSpec(l, {
  title: T(l, 'Eigenanteil für eine Teilprothese', 'Your share for a partial denture'), rechnung: EX.rechnung_prothese,
  extra: [{ id: 'kiefer', liste: true, label: T(l, 'Kiefer', 'Jaws'), def: 1, options: [{ value: '1', label: T(l, 'einer', 'one') }, { value: '2', label: T(l, 'beide', 'both') }] }, { id: 'metall', label: T(l, 'Metallbasis (Modellguss)?', 'Metal base (cast frame)?'), def: 1, options: yesNoOpts(l) }],
  teile: (v) => [{ nr: '3.1', anzahl: () => v.kiefer }, { nr: '4.5', anzahl: () => (v.metall ? v.kiefer : 0) }],
  details: T(l, 'Befund 3.1 je Kiefer für Lücken, die keine Brücke tragen, plus 4.5 je Kiefer, wenn eine Metallbasis nötig ist.', 'Finding 3.1 per jaw for gaps a bridge cannot close, plus 4.5 per jaw when a metal base is needed.'),
});
