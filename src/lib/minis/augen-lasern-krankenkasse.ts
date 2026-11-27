/** Droit aux lunettes GKV (§ 33 Abs. 2) et laser : ce que paie la caisse. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, EX, exemple, num, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Was Ihre Kasse beim Sehen zahlt', 'What your insurer pays for your eyesight'), cta: '', exemple: exemple(l, 'person'), sansEnsuite: 'Ob für die Gläser eine ärztliche Verordnung nötig ist, hängt nach § 33 Abs. 5a SGB V vom Einzelfall ab : aucun parcours unique sourcé',
  inputs: [
    { id: 'alter', label: T(l, 'Alter', 'Age'), def: EX.alterFrau, max: 110 },
    { id: 'sph', label: T(l, 'Stärke (Sphäre, „sph“) in Dioptrien', 'Strength (sphere, “sph”) in dioptres'), def: EX.sph, decimals: 2, max: 30, help: T(l, 'Vom Brillenpass, der stärkere Wert beider Augen, minus bei Kurzsicht', 'From your prescription, the stronger of both eyes, minus for short sight') },
    { id: 'cyl', label: T(l, 'Hornhautverkrümmung (Zylinder, „cyl“) in Dioptrien', 'Astigmatism (cylinder, “cyl”) in dioptres'), def: EX.cyl, decimals: 2, max: 10 },
  ],
  run: (v) => {
    const a = M.sehhilfeAnspruch({ alter: v.alter, sph: v.sph, cyl: v.cyl });
    const ans = a === 'kind' ? T(l, 'Brillengläser ja (unter 18)', 'Lenses yes (under 18)') : a === 'erwachsen' ? T(l, 'Brillengläser ja', 'Lenses yes') : T(l, 'Keine Brillengläser', 'No lenses');
    return {
      verdict: true,
      reponse: `${T(l, 'Gesetzliche Kasse', 'Statutory insurer')}: ${ans}`,
      head: [T(l, 'Ihre Werte (Sphäre / Zylinder)', 'Your values (sphere / cylinder)'), `${num(v.sph, l, 2)} / ${num(v.cyl, l, 2)} ${T(l, 'Dioptrien', 'dioptres')}`],
      rows: [[T(l, 'Augenlasern', 'Laser eye surgery'), T(l, 'nicht von der Kasse bezahlt', 'not paid by the insurer')], [T(l, 'Brillengestell', 'Frame'), T(l, 'nie', 'never')]],
      details: T(l, 'Erwachsene bekommen Gläser nur über 6 Dioptrien Kurz- oder Weitsichtigkeit, über 4 Dioptrien Hornhautverkrümmung oder bei schwerer Sehbehinderung; ab 14 Jahren neu nur bei mindestens 0,5 Dioptrien Änderung.', 'Adults receive lenses only above 6 dioptres of short or long sight, above 4 dioptres of astigmatism, or with severe visual impairment; from age 14 a new pair needs a change of at least 0.5 dioptres.'),
      sources: T(l, '§ 33 Abs. 2 und 4 SGB V; G-BA, Richtlinie Methoden vertragsärztliche Versorgung, Anlage II Nr. 13 (refraktive Augenchirurgie).', 's. 33(2) and (4) SGB V; Federal Joint Committee, guideline on methods in statutory care, Annex II no. 13 (refractive eye surgery).'),
    };
  },
});
