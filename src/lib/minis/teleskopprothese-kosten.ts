import type { MiniSpec } from '../mini-types';
import { fzSpec } from './_fz';
import { T, EX, type L } from './_kit';
export default (l: L): MiniSpec => fzSpec(l, {
  title: T(l, 'Eigenanteil für eine Teleskopprothese', 'Your share for a telescope denture'), rechnung: EX.rechnung_tele,
  extra: [{ id: 'rest', liste: true, label: T(l, 'Eigene Zähne im Kiefer', 'Own teeth left in the jaw'), def: 0, options: [{ value: '0', label: T(l, '4 oder mehr', '4 or more') }, { value: '1', label: T(l, '1 bis 3, Oberkiefer', '1 to 3, upper') }, { value: '2', label: T(l, '1 bis 3, Unterkiefer', '1 to 3, lower') }] }, { id: 'anker', label: T(l, 'Ankerzähne (Teleskope)', 'Anchor teeth (telescopes)'), def: 2, max: 6 }, { id: 'verbl', label: T(l, 'Davon sichtbar verblendet', 'Of which with visible facing'), def: 0, max: 6 }],
  teile: (v) => v.rest === 0
    ? [{ nr: '3.1', anzahl: () => 1 }, { nr: '3.2', anzahl: () => Math.min(2, v.anker) }, { nr: '4.7', anzahl: () => Math.min(v.verbl, v.anker) }]
    : [{ nr: v.rest === 1 ? '4.1' : '4.3', anzahl: () => 1 }, { nr: '4.6', anzahl: () => Math.min(3, v.anker) }, { nr: '4.7', anzahl: () => Math.min(v.verbl, v.anker) }],
  details: T(l, 'Mit 4 oder mehr Zähnen: 3.1 je Kiefer plus 3.2 je Eckzahn oder 1. Prämolar (höchstens zweimal je Kiefer). Mit 1 bis 3 Zähnen: 4.1 oder 4.3 plus 4.6 je Ankerzahn. Sichtbare Verblendung: 4.7 je Ankerzahn.', 'With 4 or more teeth: 3.1 per jaw plus 3.2 per canine or first premolar (twice per jaw at most). With 1 to 3 teeth: 4.1 or 4.3 plus 4.6 per anchor tooth. Visible facing: 4.7 per anchor tooth.'),
});
