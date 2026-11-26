/** Kinderwunsch : GKV 50 % (§ 27a) + Bund-Länder (informationsportal-kinderwunsch.de). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, EX, exemple, yesNoOpts, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Ein Behandlungszyklus: wer zahlt was', 'One treatment cycle: who pays what'), cta: '', exemple: exemple(l),
  inputs: [
    { id: 'kosten', label: T(l, 'Kosten des Zyklus laut Behandlungsplan', 'Cost of the cycle on the treatment plan'), def: EX.kosten_ivf, unit: '€', max: 30000 },
    { id: 'versuch', label: T(l, 'Versuch Nr.', 'Attempt no.'), def: 1, options: ['1', '2', '3', '4'].map((x) => ({ value: x, label: x })) },
    { id: 'verheiratet', label: T(l, 'Verheiratet?', 'Married?'), def: EX.verheiratet, options: yesNoOpts(l) },
    { id: 'frau', label: T(l, 'Alter der Frau', 'Woman’s age'), def: EX.alterFrau, max: 60 },
    { id: 'mann', label: T(l, 'Alter des Mannes', 'Man’s age'), def: EX.alterMann, max: 80 },
    { id: 'land', label: T(l, 'Wohnsitz in HB, HE, MV, NI, RP, SL, SN, ST oder TH?', 'Living in HB, HE, MV, NI, RP, SL, SN, ST or TH?'), def: 0, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const r = M.kinderwunsch({ kosten: v.kosten, versuch: v.versuch, verheiratet: !!v.verheiratet, alterFrau: v.frau, alterMann: v.mann, landKoop: !!v.land });
    return {
      head: [T(l, 'Ihr Eigenanteil', 'Your share'), eur(r.eigen, l)],
      rows: [[T(l, 'Krankenkasse (50 %)', 'Statutory insurer (50%)'), eur(r.gkv, l)], [T(l, 'Bund, bis zu', 'Federal grant, up to'), eur(r.bund, l)], [T(l, 'Land, mindestens gleich viel', 'State grant, at least as much'), eur(r.land, l)]],
      alert: !r.alterOk ? T(l, 'Altersgrenzen nicht erfüllt: Frau 25 bis unter 40, Mann 25 bis unter 50.', 'Age limits not met: woman 25 to under 40, man 25 to under 50.') : !v.verheiratet ? T(l, 'Nicht verheiratet: die gesetzliche Kasse zahlt nichts.', 'Not married: statutory insurance pays nothing.') : v.versuch > 3 ? T(l, 'Ab dem 4. Versuch zahlt die Kasse nach § 27a nichts mehr.', 'From the 4th attempt statutory insurance pays nothing under s. 27a.') : undefined,
      details: T(l, 'Kasse: 50 % der genehmigten Kosten, nach genehmigtem Behandlungsplan. Bund und Land: nur in den neun kooperierenden Ländern, Antrag vor Beginn; der Bund zahlt bis zu 25 % (verheiratet) oder 12,5 % (unverheiratet) des Rests, das Land mindestens ebenso viel.', 'Insurer: 50% of approved costs, after an approved treatment plan. Federal and state: only in the nine cooperating states, apply before treatment; the federal grant is up to 25% (married) or 12.5% (unmarried) of the rest, the state pays at least as much.'),
      sources: T(l, '§ 27a SGB V; Informationsportal Kinderwunsch des BMBFSFJ (Bund-Länder-Förderung).', 's. 27a SGB V; Federal Family Ministry fertility portal (federal and state grants).'),
    };
  },
});
