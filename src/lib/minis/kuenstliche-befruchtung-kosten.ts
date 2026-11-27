/** Kinderwunsch : GKV 50 % (§ 27a) + Bund-Länder (informationsportal-kinderwunsch.de). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, pct, EX, exemple, yesNoOpts, laenderListe, type L } from './_kit';
import { P } from '../engine/params';
const K = P.kinderwunsch;
export default (l: L): MiniSpec => ({
  title: T(l, 'Ein Behandlungszyklus: wer zahlt was', 'One treatment cycle: who pays what'), cta: '', exemple: exemple(l, 'kiwu'), sansEnsuite: 'étape propre à chaque réponse (out.ensuite)',
  inputs: [
    { id: 'kosten', label: T(l, 'Kosten des Zyklus laut Behandlungsplan', 'Cost of the cycle on the treatment plan'), def: EX.kosten_ivf, unit: '€', max: 30000 },
    { id: 'versuch', liste: true, label: T(l, 'Der wievielte Versuch ist es?', 'Which attempt is this?'), def: 1, options: ['1', '2', '3', '4'].map((x) => ({ value: x, label: x })) },
    // Choix qui renverse la réponse : boutons sans valeur d'avance (éditeur, 27/11) ; 1 = Nein, 2 = Ja.
    // Id « ehe », pas « verheiratet » : tests/trame-2026-11-26c (horsExemple) exige def = params.exemple même pour un champ `choisir`.
    { id: 'ehe', label: T(l, 'Verheiratet?', 'Married?'), def: 0, choisir: T(l, 'Bitte zuerst wählen: verheiratet, ja oder nein?', 'Please choose first: married, yes or no?'), options: [{ value: '1', label: T(l, 'Nein', 'No') }, { value: '2', label: T(l, 'Ja', 'Yes') }] },
    { id: 'frau', label: T(l, 'Alter der Frau', 'Woman’s age'), def: EX.alterFrau, max: 60 },
    { id: 'mann', label: T(l, 'Alter des Mannes', 'Man’s age'), def: EX.alterMann, max: 80 },
    { id: 'land', label: T(l, `Wohnen Sie in ${laenderListe(l)}?`, `Do you live in ${laenderListe(l)}?`), def: 0, options: yesNoOpts(l) },
  ],
  run: (v) => {
    const r = M.kinderwunsch({ kosten: v.kosten, versuch: v.versuch, verheiratet: v.ehe === 2, alterFrau: v.frau, alterMann: v.mann, landKoop: !!v.land });
    return {
      head: [T(l, 'Ihr Eigenanteil', 'Your share'), eur(r.eigen, l)],
      rows: [[T(l, `Krankenkasse (${pct(K.gkv_anteil, l)})`, `Statutory insurer (${pct(K.gkv_anteil, l)})`), eur(r.gkv, l)], [T(l, 'Bund, bis zu', 'Federal grant, up to'), eur(r.bund, l)], [T(l, 'Land, mindestens gleich viel', 'State grant, at least as much'), eur(r.land, l)]],
      alert: !r.alterOk ? T(l, `Altersgrenzen nicht erfüllt: Frau ${K.alter_min} bis unter ${K.alter_max_frau}, Mann ${K.alter_min} bis unter ${K.alter_max_mann}.`, `Age limits not met: woman ${K.alter_min} to under ${K.alter_max_frau}, man ${K.alter_min} to under ${K.alter_max_mann}.`) : v.ehe !== 2 ? T(l, 'Nicht verheiratet: die gesetzliche Kasse zahlt nichts.', 'Not married: statutory insurance pays nothing.') : v.versuch > 3 ? T(l, 'Nach drei erfolglosen Versuchen zahlt die gesetzliche Kasse nichts mehr.', 'After three unsuccessful attempts statutory insurance pays nothing more.') : undefined,
      // § 27a Abs. 3 SGB V (plan soumis à la caisse avant le début) ; informationsportal-kinderwunsch.de : aide Bund/Land « vor Beginn der Behandlung beantragt ».
      ensuite: { texte: [v.ehe === 2 && r.alterOk && v.versuch <= 3 ? T(l, 'Vor Beginn der Behandlung legen Sie Ihrer Krankenkasse den Behandlungsplan zur Genehmigung vor.', 'Before treatment starts, submit the treatment plan to your statutory insurer for approval.') : '', v.land ? T(l, 'Die Förderung von Bund und Land beantragen Sie vor Beginn der Behandlung bei der Bewilligungsbehörde Ihres Landes.', 'Apply for the federal and state grant before treatment starts, at the grant authority of your state.') : ''].filter(Boolean).join(' ') || T(l, 'Ob Ihr Land eine eigene Förderung hat, zeigt der Förder-Check des Bundesportals.', 'The federal portal’s grant check shows whether your state has its own grant.'),
        lien: [T(l, 'Förder-Check (Bundesportal) →', 'Grant check (federal portal) →'), P.sources.kiwuBund.url] },
      details: T(l, `Kasse: ${pct(K.gkv_anteil, l)} der genehmigten Kosten, nach genehmigtem Behandlungsplan. Bund und Land: nur in den ${K.laender_kooperation.length} kooperierenden Ländern, nur für die Befruchtung im Labor (IVF, ICSI), erste bis vierte Behandlung, Antrag vor Beginn. Der Bund zahlt bis zu ${pct(K.bund_verheiratet_1_3, l)} des Rests (verheiratet); unverheiratet bis zu ${pct(K.bund_unverheiratet_1_3, l, 1)}, bei der vierten Behandlung bis zu ${pct(K.bund_unverheiratet_4, l)}. Das Land zahlt mindestens ebenso viel. Kein Rechtsanspruch: die Behörde entscheidet im Rahmen der verfügbaren Mittel, einzelne Länder haben engere Bedingungen.`, `Insurer: ${pct(K.gkv_anteil, l)} of approved costs, after an approved treatment plan. Federal and state: only in the ${K.laender_kooperation.length} cooperating states, only for fertilisation in the lab (IVF, ICSI), first to fourth treatment, apply before treatment. The federal grant is up to ${pct(K.bund_verheiratet_1_3, l)} of the rest (married); unmarried up to ${pct(K.bund_unverheiratet_1_3, l, 1)}, and up to ${pct(K.bund_unverheiratet_4, l)} for the fourth treatment. The state pays at least as much. No legal entitlement: the authority decides within the funds available, and some states set tighter conditions.`),
      sources: T(l, '§ 27a SGB V; G-BA, Richtlinien über künstliche Befruchtung Nr. 8; Richtlinie des BMFSFJ über Zuwendungen zur Förderung von Maßnahmen der assistierten Reproduktion, Nr. 3 bis 6; Informationsportal Kinderwunsch (kooperierende Länder).', 's. 27a SGB V; Federal Joint Committee, guideline on assisted reproduction, no. 8; Federal Family Ministry directive on grants for assisted reproduction, nos. 3 to 6; federal fertility portal (cooperating states).'),
    };
  },
});
