/** Appareil adulte : GOZ 6030/6040/6050 × mâchoires + 6100 × brackets ; GKV seulement anomalie sévère combinée (§ 28 Abs. 2). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, faktorInput, yesNoOpts, QUELLE_GOZ, ENSUITE_GOZ, type L } from './_kit';
const NR = ['6030', '6040', '6050'];
export default (l: L): MiniSpec => ({
  title: T(l, 'Zahnspange als Erwachsener: Honorar', 'Braces as an adult: the fee'), cta: '', exemple: exemple(l), ensuite: ENSUITE_GOZ(l),
  inputs: [
    { id: 'umfang', label: T(l, 'Umfang laut Plan', 'Extent on your plan'), def: 1, options: [{ value: '0', label: T(l, 'gering', 'minor') }, { value: '1', label: T(l, 'mittel', 'medium') }, { value: '2', label: T(l, 'hoch', 'major') }] },
    { id: 'kiefer', liste: true, label: T(l, 'Kiefer', 'Jaws'), def: 2, options: [{ value: '1', label: T(l, 'einer', 'one') }, { value: '2', label: T(l, 'beide', 'both') }] },
    { id: 'brackets', label: T(l, 'Brackets', 'Brackets'), def: EX.brackets, max: 32 },
    faktorInput(l, EX.faktorZ),
    { id: 'chirurgie', label: T(l, 'Kieferchirurgie mit geplant?', 'Jaw surgery planned too?'), def: 0, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const um = M.goz(NR[v.umfang] ?? '6040', v.faktor, v.kiefer);
    const br = M.goz('6100', v.faktor, v.brackets);
    const sum = Math.round((um + br) * 100) / 100;
    return {
      head: [T(l, 'Honorar nach GOZ', 'Fee under GOZ'), eur(sum, l)],
      rows: [[T(l, 'Kieferumformung', 'Jaw reshaping'), eur2(um, l)], [T(l, 'Brackets kleben (GOZ 6100)', 'Bonding brackets (GOZ 6100)'), eur2(br, l)], [T(l, 'Kasse zahlt', 'Insurer pays'), v.chirurgie ? T(l, 'möglich, bei schwerer Kieferanomalie', 'possibly, for a severe jaw anomaly') : eur(0, l)]],
      alert: T(l, 'Ohne Material, Labor und Diagnostik: diese Posten stehen getrennt im Plan.', 'Excludes material, lab work and diagnostics: they appear separately on the plan.'),
      sources: `${QUELLE_GOZ(l)} ${T(l, '§ 28 Abs. 2 Satz 6 und 7 SGB V.', 's. 28(2) sentences 6-7 SGB V.')}`,
    };
  },
});
