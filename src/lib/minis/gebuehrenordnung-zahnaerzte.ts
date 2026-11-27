/** GOZ : points × Punktwert × facteur, seuil 2,3. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur2, EX, exemple, faktorInput, num, P, QUELLE_GOZ, ENSUITE_GOZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'GOZ-Gebühr aus Punkten und Faktor', 'GOZ fee from points and multiplier'), cta: '', exemple: exemple(l), ensuite: ENSUITE_GOZ(l),
  inputs: [{ id: 'punkte', label: T(l, 'Punktzahl der Leistung', 'Points of the item'), def: P.goz.nr['2210'], max: 20000, help: T(l, `Steht im Gebührenverzeichnis; Beispiel: Nummer 2210, Vollkrone = ${num(P.goz.nr['2210'], l)} Punkte`, `Listed in the fee schedule; example: item 2210, full crown = ${num(P.goz.nr['2210'], l)} points`) }, faktorInput(l, EX.faktorZ)],
  run: (v) => ({
    head: [T(l, 'Gebühr', 'Fee'), eur2(M.gozPunkte(v.punkte, v.faktor), l)],
    rows: [[T(l, 'Einfachsatz (1,0)', 'Single rate (1.0)'), eur2(M.gozPunkte(v.punkte, 1), l)], [T(l, 'Regelsatz (2,3)', 'Standard rate (2.3)'), eur2(M.gozPunkte(v.punkte, 2.3), l)], [T(l, 'Höchstsatz (3,5)', 'Maximum (3.5)'), eur2(M.gozPunkte(v.punkte, 3.5), l)], [T(l, 'Ihr Faktor', 'Your multiplier'), `${num(v.faktor, l, 1)}×`]],
    alert: M.ueberSchwelleGoz(v.faktor) ? T(l, 'Über 2,3: nur mit schriftlicher, verständlicher Begründung auf der Rechnung.', 'Above 2.3: only with written, understandable reasons on the bill.') : undefined,
    sources: QUELLE_GOZ(l),
  }),
});
