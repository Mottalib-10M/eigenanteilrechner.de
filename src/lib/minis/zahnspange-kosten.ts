/** Zahnspange : honoraire de la Kieferumformung selon l'ampleur et le facteur (GOZ 6030-6050), une mâchoire. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur2, EX, exemple, faktorInput, QUELLE_GOZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Honorar je Kiefer nach Umfang', 'Fee per jaw by extent'), cta: '', exemple: exemple(l),
  inputs: [faktorInput(l, EX.faktor)],
  run: (v) => ({
    head: [T(l, 'Mittlerer Umfang, je Kiefer', 'Medium extent, per jaw'), eur2(M.goz('6040', v.faktor), l)],
    rows: [[T(l, 'Geringer Umfang (6030)', 'Minor extent (6030)'), eur2(M.goz('6030', v.faktor), l)], [T(l, 'Mittlerer Umfang (6040)', 'Medium extent (6040)'), eur2(M.goz('6040', v.faktor), l)], [T(l, 'Hoher Umfang (6050)', 'Major extent (6050)'), eur2(M.goz('6050', v.faktor), l)]],
    details: T(l, 'Mittel: mindestens drei, hoch: mindestens vier der fünf Kriterien der GOZ (bewegte Zahngruppen, Ausmaß über 2 mm, Art der Bewegung, Richtung, zusätzliche Verankerung).', 'Medium: at least three, major: at least four of the five GOZ criteria (tooth groups moved, movement over 2 mm, type of movement, direction, extra anchorage).'),
    sources: QUELLE_GOZ(l),
  }),
});
