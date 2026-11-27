/** IRM en privé : GOÄ 5700-5730 × facteur (1,0-2,5) + suppléments. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, faktorInput, yesNoOpts, type L } from './_kit';
const REG = (l: L) => [['5700', T(l, 'Kopf', 'Head')], ['5705', T(l, 'Wirbelsäule', 'Spine')], ['5715', T(l, 'Brustkorb', 'Chest')], ['5720', T(l, 'Bauch oder Becken', 'Abdomen or pelvis')], ['5721', T(l, 'Brust', 'Breast')], ['5729', T(l, 'Gelenk (Knie, Schulter…)', 'Joint (knee, shoulder…)')], ['5730', T(l, 'Arm oder Bein mit 2 Gelenken', 'Limb with 2 large joints')]];
export default (l: L): MiniSpec => ({
  title: T(l, 'MRT als Selbstzahler nach GOÄ', 'MRI as a self-payer under GOÄ'), cta: '', exemple: exemple(l, 'person'), ensuite: { texte: T(l, 'Fragen Sie vor dem Termin nach dem Steigerungssatz: für MRT-Leistungen gilt das 1,0- bis 2,5-fache, über dem 1,8-fachen nur bei Besonderheiten der Untersuchung, die die Rechnung nennt.', 'Ask for the multiplier before the appointment: MRI items are billed at 1.0 to 2.5 times, above 1.8 only for particular features of the examination, which the bill states.') },
  inputs: [
    { id: 'reg', label: T(l, 'Region', 'Body area'), def: 5, options: REG(l).map(([, x], i) => ({ value: String(i), label: x })) },
    faktorInput(l, EX.faktorO, 2.5),
    { id: 'km', label: T(l, 'Mit Kontrastmittel-Serie?', 'With a contrast series?'), def: 0, options: yesNoOpts(l) },
    { id: 'ber', label: T(l, 'Mit Arztgespräch?', 'With a consultation?'), def: 1, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const [nr, name] = REG(l)[v.reg] ?? REG(l)[0];
    const r = M.mrt({ nr, faktor: v.faktor, kontrast: !!v.km, analyse: false, beratung: !!v.ber });
    return {
      head: [T(l, 'Rechnung nach GOÄ', 'Bill under GOÄ'), eur(r.summe, l)],
      rows: [[`${name} (GOÄ ${nr})`, eur2(r.region, l)], [T(l, 'Ergänzende Serie (5731)', 'Additional series (5731)'), eur2(r.serie, l)], [T(l, 'Beratung (Nr. 1)', 'Consultation (no. 1)'), eur2(r.ber, l)]],
      alert: v.faktor > 1.8 ? T(l, 'Über dem 1,8-fachen Satz muss die Rechnung den Grund nennen.', 'Above 1.8 the bill must state the reason.') : undefined,
      details: T(l, 'Technische Leistungen: 1,0- bis 2,5-fach, üblich bis 1,8. Kontrastmittel selbst wird als Auslage zusätzlich berechnet.', 'Technical services: 1.0 to 2.5 times, normally up to 1.8. The contrast agent itself is billed on top as an expense.'),
      sources: T(l, '§ 5 Abs. 3 GOÄ; GOÄ Anlage, Abschnitt O III (Nr. 5700 bis 5735).', 's. 5(3) GOÄ; GOÄ Annex, section O III (items 5700 to 5735).'),
    };
  },
});
