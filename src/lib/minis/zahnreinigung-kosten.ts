/** PZR : GOZ 1040 × dents × facteur. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, EX, exemple, faktorInput, QUELLE_GOZ, ENSUITE_GOZ, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Preis der professionellen Zahnreinigung', 'Price of a professional cleaning'), cta: '', exemple: exemple(l), ensuite: ENSUITE_GOZ(l),
  inputs: [
    { id: 'zaehne', label: T(l, 'Zähne, Implantate und Brückenglieder', 'Teeth, implants and bridge units'), def: EX.zaehne, max: 32 },
    faktorInput(l, EX.faktorZ),
    { id: 'mal', label: T(l, 'Reinigungen pro Jahr', 'Cleanings per year'), def: 2, max: 4 },
  ],
  run: (v) => {
    const je = M.goz('1040', v.faktor);
    const mal = M.goz('1040', v.faktor, v.zaehne);
    return {
      head: [T(l, 'Eine Zahnreinigung', 'One cleaning'), eur2(mal, l)],
      rows: [[T(l, 'Je Zahn (GOZ 1040)', 'Per tooth (GOZ 1040)'), eur2(je, l)], [T(l, 'Pro Jahr', 'Per year'), eur2(Math.round(mal * v.mal * 100) / 100, l)], [T(l, 'Beim 3,5-fachen Satz', 'At the 3.5 multiplier'), eur2(M.goz('1040', 3.5, v.zaehne), l)]],
      alert: M.ueberSchwelleGoz(v.faktor) ? T(l, 'Über dem 2,3-fachen Satz muss die Rechnung den Grund nennen.', 'Above 2.3 the bill must state the reason.') : undefined,
      details: T(l, 'Die PZR ist keine Kassenleistung für Erwachsene; manche Kassen geben einen freiwilligen Zuschuss, die Höhe steht in ihrer Satzung. Fluoridierung und Politur sind in der Nummer 1040 enthalten.', 'Professional cleaning is not a statutory benefit for adults; some insurers pay a voluntary contribution set in their own rules. Fluoride and polishing are included in item 1040.'),
      sources: QUELLE_GOZ(l),
    };
  },
});
