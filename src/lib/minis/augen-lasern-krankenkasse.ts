/** Droit aux lunettes GKV (§ 33 Abs. 2) et laser : ce que paie la caisse. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, EX, exemple, num, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was Ihre Kasse beim Sehen zahlt', 'What your insurer pays for your eyesight'), cta: '', exemple: exemple(l),
  inputs: [
    { id: 'alter', label: T(l, 'Alter', 'Age'), def: EX.alterFrau, max: 110 },
    { id: 'sph', label: T(l, 'Stärkster Wert Sphäre (dpt)', 'Strongest sphere value (D)'), def: EX.sph, decimals: 2, max: 30, help: T(l, 'Vom Brillenpass, minus bei Kurzsicht', 'From your prescription, minus for short sight') },
    { id: 'cyl', label: T(l, 'Zylinder (dpt)', 'Cylinder (D)'), def: EX.cyl, decimals: 2, max: 10 },
  ],
  run: (v) => {
    const a = M.sehhilfeAnspruch({ alter: v.alter, sph: v.sph, cyl: v.cyl });
    const ans = a === 'kind' ? T(l, 'Brillengläser ja (unter 18)', 'Lenses yes (under 18)') : a === 'erwachsen' ? T(l, 'Brillengläser ja', 'Lenses yes') : T(l, 'Keine Brillengläser', 'No lenses');
    return {
      verdict: true,
      head: [T(l, 'Gesetzliche Kasse', 'Statutory insurer'), ans],
      rows: [[T(l, 'Augenlasern', 'Laser eye surgery'), T(l, 'nicht von der Kasse bezahlt', 'not paid by the insurer')], [T(l, 'Brillengestell', 'Frame'), T(l, 'nie', 'never')], [T(l, 'Ihre Werte', 'Your values'), `${num(v.sph, l, 2)} / ${num(v.cyl, l, 2)} dpt`]],
      details: T(l, 'Erwachsene bekommen Gläser nur über 6 Dioptrien Kurz- oder Weitsichtigkeit, über 4 Dioptrien Hornhautverkrümmung oder bei schwerer Sehbehinderung; ab 14 Jahren neu nur bei mindestens 0,5 Dioptrien Änderung.', 'Adults receive lenses only above 6 dioptres of short or long sight, above 4 dioptres of astigmatism, or with severe visual impairment; from age 14 a new pair needs a change of at least 0.5 dioptres.'),
      sources: T(l, '§ 33 Abs. 2 und 4 SGB V.', 's. 33(2) and (4) SGB V.'),
    };
  },
});
