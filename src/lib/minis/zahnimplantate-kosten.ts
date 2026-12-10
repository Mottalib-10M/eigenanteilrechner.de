/** Implantat : honoraire GOZ 9000 + 9010 + 2200, Labor tapé, moins le FZ du Befund 2.1 (andersartige Versorgung, § 55 Abs. 5). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, eur2, num, P, EX, exemple, bonusInput, hkpInput, faktorInput, stufeLabel, QUELLE_GOZ, ENSUITE_HKP, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Kosten eines Einzelzahn-Implantats', 'Cost of a single-tooth implant'), cta: '', exemple: exemple(l), ensuite: ENSUITE_HKP(l),
  inputs: [
    faktorInput(l, EX.faktorZ),
    { id: 'labor', label: T(l, 'Labor und Material laut Angebot', 'Lab and material from your quote'), def: EX.labor_implantat, unit: '€', max: 20000, help: T(l, 'Implantatkörper, Aufbau, Krone aus dem Labor', 'Implant body, abutment, lab-made crown') },
    bonusInput(l),
    hkpInput(l),
  ],
  run: (v) => {
    const s = v.bonus as M.Stufe;
    const hon = M.goz('9000', v.faktor) + M.goz('9010', v.faktor) + M.goz('2200', v.faktor);
    const total = Math.round((hon + v.labor) * 100) / 100;
    const fz = M.festzuschuss('2.1', s, 1, v.hkp === 1);
    return {
      head: [T(l, 'Ihr Eigenanteil', 'Your share'), eur(M.eigenanteil(total, fz), l)],
      rows: [[T(l, 'Zahnärztliches Honorar (GOZ)', 'Dentist’s fee (GOZ)'), eur2(Math.round(hon * 100) / 100, l)], [T(l, 'Labor und Material', 'Lab and material'), eur(v.labor, l)], [T(l, 'Gesamt', 'Total'), eur(total, l)], [T(l, 'Festzuschuss Befund 2.1', 'Subsidy, finding 2.1'), `− ${eur2(fz, l)} (${stufeLabel(s, l, v.hkp === 1)})`]],
      details: T(l, `Honorar = GOZ 9000 (Planung, ${num(P.goz.nr['9000'], l)} Punkte) + 9010 (Implantation, ${num(P.goz.nr['9010'], l)} Punkte) + 2200 (Krone auf dem Implantat, ${num(P.goz.nr['2200'], l)} Punkte). Knochenaufbau, Röntgen und Narkose kommen gegebenenfalls hinzu.`, `Fee = GOZ 9000 (planning, ${num(P.goz.nr['9000'], l)} points) + 9010 (placing the implant, ${num(P.goz.nr['9010'], l)} points) + 2200 (crown on the implant, ${num(P.goz.nr['2200'], l)} points). Bone grafting, X-rays and anaesthesia come on top where needed.`),
      sources: `${QUELLE_GOZ(l)} ${T(l, '§ 28 Abs. 2 Satz 9, § 55 Abs. 5, § 87 Abs. 1a SGB V.', 's. 28(2) sentence 9, s. 55(5), s. 87(1a) SGB V.')}`,
    };
  },
});
