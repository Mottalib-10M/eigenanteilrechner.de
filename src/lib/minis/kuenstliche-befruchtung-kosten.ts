/** Kinderwunsch : GKV 50 % (§ 27a) + Bund-Länder (informationsportal-kinderwunsch.de). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, pct, EX, exemple, yesNoOpts, laenderListe, type L } from './_kit';
import { P } from '../engine/params';
const K = P.kinderwunsch;
export default (l: L): MiniSpec => ({
  title: T(l, 'Ein Behandlungszyklus: wer zahlt was', 'One treatment cycle: who pays what'), cta: '', exemple: exemple(l),
  inputs: [
    { id: 'kosten', label: T(l, 'Kosten des Zyklus laut Behandlungsplan', 'Cost of the cycle on the treatment plan'), def: EX.kosten_ivf, unit: '€', max: 30000 },
    { id: 'versuch', label: T(l, 'Der wievielte Versuch ist es?', 'Which attempt is this?'), def: 1, options: ['1', '2', '3', '4'].map((x) => ({ value: x, label: x })) },
    { id: 'verheiratet', label: T(l, 'Verheiratet?', 'Married?'), def: EX.verheiratet, options: yesNoOpts(l) },
    { id: 'frau', label: T(l, 'Alter der Frau', 'Woman’s age'), def: EX.alterFrau, max: 60 },
    { id: 'mann', label: T(l, 'Alter des Mannes', 'Man’s age'), def: EX.alterMann, max: 80 },
    { id: 'land', label: T(l, `Wohnen Sie in ${laenderListe(l)}?`, `Do you live in ${laenderListe(l)}?`), def: 0, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const r = M.kinderwunsch({ kosten: v.kosten, versuch: v.versuch, verheiratet: !!v.verheiratet, alterFrau: v.frau, alterMann: v.mann, landKoop: !!v.land });
    return {
      head: [T(l, 'Ihr Eigenanteil', 'Your share'), eur(r.eigen, l)],
      rows: [[T(l, `Krankenkasse (${pct(K.gkv_anteil, l)})`, `Statutory insurer (${pct(K.gkv_anteil, l)})`), eur(r.gkv, l)], [T(l, 'Bund, bis zu', 'Federal grant, up to'), eur(r.bund, l)], [T(l, 'Land, mindestens gleich viel', 'State grant, at least as much'), eur(r.land, l)]],
      alert: !r.alterOk ? T(l, `Altersgrenzen nicht erfüllt: Frau ${K.alter_min} bis unter ${K.alter_max_frau}, Mann ${K.alter_min} bis unter ${K.alter_max_mann}.`, `Age limits not met: woman ${K.alter_min} to under ${K.alter_max_frau}, man ${K.alter_min} to under ${K.alter_max_mann}.`) : !v.verheiratet ? T(l, 'Nicht verheiratet: die gesetzliche Kasse zahlt nichts.', 'Not married: statutory insurance pays nothing.') : v.versuch > 3 ? T(l, 'Nach drei erfolglosen Versuchen zahlt die gesetzliche Kasse nichts mehr.', 'After three unsuccessful attempts statutory insurance pays nothing more.') : undefined,
      details: T(l, `Kasse: ${pct(K.gkv_anteil, l)} der genehmigten Kosten, nach genehmigtem Behandlungsplan. Bund und Land: nur in den ${K.laender_kooperation.length} kooperierenden Ländern, nur für die Befruchtung im Labor (IVF, ICSI), erste bis vierte Behandlung, Antrag vor Beginn. Der Bund zahlt bis zu ${pct(K.bund_verheiratet_1_3, l)} des Rests (verheiratet); unverheiratet bis zu ${pct(K.bund_unverheiratet_1_3, l, 1)}, bei der vierten Behandlung bis zu ${pct(K.bund_unverheiratet_4, l)}. Das Land zahlt mindestens ebenso viel. Kein Rechtsanspruch: die Behörde entscheidet im Rahmen der verfügbaren Mittel, einzelne Länder haben engere Bedingungen.`, `Insurer: ${pct(K.gkv_anteil, l)} of approved costs, after an approved treatment plan. Federal and state: only in the ${K.laender_kooperation.length} cooperating states, only for fertilisation in the lab (IVF, ICSI), first to fourth treatment, apply before treatment. The federal grant is up to ${pct(K.bund_verheiratet_1_3, l)} of the rest (married); unmarried up to ${pct(K.bund_unverheiratet_1_3, l, 1)}, and up to ${pct(K.bund_unverheiratet_4, l)} for the fourth treatment. The state pays at least as much. No legal entitlement: the authority decides within the funds available, and some states set tighter conditions.`),
      sources: T(l, '§ 27a SGB V; G-BA, Richtlinien über künstliche Befruchtung Nr. 8; Richtlinie des BMFSFJ über Zuwendungen zur Förderung von Maßnahmen der assistierten Reproduktion, Nr. 3 bis 6; Informationsportal Kinderwunsch (kooperierende Länder).', 's. 27a SGB V; Federal Joint Committee, guideline on assisted reproduction, no. 8; Federal Family Ministry directive on grants for assisted reproduction, nos. 3 to 6; federal fertility portal (cooperating states).'),
    };
  },
});
