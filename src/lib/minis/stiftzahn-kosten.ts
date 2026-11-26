import type { MiniSpec } from '../mini-types';
import { fzSpec } from './_fz';
import { T, EX, type L } from './_kit';
export default (l: L): MiniSpec => fzSpec(l, {
  title: T(l, 'Eigenanteil für Stiftaufbau und Krone', 'Your share for a post and crown'), rechnung: EX.rechnung_stift,
  extra: [{ id: 'stift', label: T(l, 'Art des Stifts', 'Type of post'), def: 0, options: [{ value: '0', label: T(l, 'konfektioniert', 'prefabricated') }, { value: '1', label: T(l, 'gegossen', 'cast') }] }],
  teile: (v) => [{ nr: v.stift ? '1.5' : '1.4', anzahl: () => 1 }, { nr: '1.1', anzahl: () => 1 }],
  details: T(l, 'Nach einer Wurzelbehandlung: Befund 1.4 (konfektionierter) oder 1.5 (gegossener Stiftaufbau) plus 1.1 für die Krone darauf.', 'After root-canal treatment: finding 1.4 (prefabricated) or 1.5 (cast post and core) plus 1.1 for the crown on top.'),
});
