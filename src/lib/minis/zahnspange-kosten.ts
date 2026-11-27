/** Zahnspange : qui paie selon l'âge au début du traitement (§ 28 Abs. 2 S. 6-7, § 29 SGB V), et l'honoraire GOZ
 *  6030-6050 par mâchoire. La page adulte calcule le total (mâchoires, brackets) ; celle-ci répond à « Kasse ou moi ? ». */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { P } from '../engine/params';
import { T, eur2, pct, exemple, faktorInput, EX, QUELLE_GOZ, ENSUITE_GOZ, KFO_ZURUECK, KFO_MEHR, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Zahnspange: zahlt die Kasse oder zahlen Sie?', 'Braces: does the insurer pay, or do you?'), cta: '', exemple: exemple(l, 'kind'), sansEnsuite: 'étape propre à chaque réponse (out.ensuite)',
  inputs: [
    { id: 'alter', label: T(l, 'Alter bei Beginn der Behandlung', 'Age when treatment starts'), def: 0,
      // Choix qui renverse la réponse : boutons sans valeur d'avance (éditeur, 27/11) ; 1 = unter 18, 2 = ab 18.
      choisir: T(l, 'Bitte zuerst das Alter bei Beginn wählen', 'Please choose the age at the start first'), options: [{ value: '1', label: T(l, `unter ${P.kfo.alter_grenze} Jahren`, `under ${P.kfo.alter_grenze}`) }, { value: '2', label: T(l, `${P.kfo.alter_grenze} Jahre oder älter`, `${P.kfo.alter_grenze} or older`) }] },
    { ...faktorInput(l, EX.faktorZ), showIf: (v) => v.alter === 2 },
  ],
  run: (v) => {
    const fees: Array<[string, string]> = [[T(l, 'Geringer Umfang, je Kiefer', 'Minor extent, per jaw'), eur2(M.goz('6030', v.faktor), l)], [T(l, 'Mittlerer Umfang, je Kiefer', 'Medium extent, per jaw'), eur2(M.goz('6040', v.faktor), l)], [T(l, 'Hoher Umfang, je Kiefer', 'Major extent, per jaw'), eur2(M.goz('6050', v.faktor), l)]];
    const quellen = `${QUELLE_GOZ(l)} ${T(l, '§ 28 Abs. 2 Satz 6 und 7, § 29 SGB V.', 's. 28(2) sentences 6-7, s. 29 SGB V.')}`;
    if (v.alter === 1) return {
      reponse: T(l, 'Die Kasse zahlt, Sie zahlen vorab einen Anteil', 'The insurer pays; you pay a share up front'),
      head: [T(l, 'Ihr Anteil vorab', 'Your share up front'), pct(P.kfo.anteil, l)],
      ensuite: { texte: `${KFO_ZURUECK(l)} ${KFO_MEHR(l)}` },
      rows: [[T(l, 'Für das zweite und jedes weitere Kind', 'For the second and each further child'), pct(P.kfo.anteil_weiteres_kind, l)], [T(l, 'Nach Abschluss der Behandlung', 'Once treatment is completed'), T(l, 'Anteil kommt zurück', 'share is refunded')], [T(l, 'Gewählte Extras (Mehrleistungen)', 'Extras you choose'), T(l, 'zahlen Sie selbst', 'you pay yourself')]],
      alert: T(l, 'Nur wenn die Fehlstellung Kauen, Beißen, Sprechen oder Atmen erheblich beeinträchtigt oder zu beeinträchtigen droht; das stellt die Praxis fest.', 'Only if the misalignment seriously impairs, or threatens to impair, chewing, biting, speaking or breathing; the practice establishes that.'),
      go: [T(l, 'Ihren Anteil in Euro rechnen: Zahnspange beim Kind →', 'Work out your share in euros: braces for children →'), T(l, '/de/zahnspange-kinder-kosten/', '/en/braces-for-children-cost/')],
      details: T(l, 'Der Anteil bezieht sich auf die Kosten der Kassenbehandlung. Die Kasse zahlt ihn zurück, wenn die Behandlung im geplanten Umfang abgeschlossen ist.', 'The share relates to the cost of the statutory treatment. The insurer refunds it once treatment is completed to the planned extent.'),
      sources: quellen,
    };
    return {
      reponse: T(l, 'Ab 18 zahlen Sie selbst', 'From 18 you pay yourself'),
      head: [T(l, 'Mittlerer Umfang, je Kiefer', 'Medium extent, per jaw'), eur2(M.goz('6040', v.faktor), l)],
      ensuite: ENSUITE_GOZ(l),
      rows: [fees[0], fees[2], [T(l, 'Kasse zahlt', 'Insurer pays'), T(l, 'nur bei schwerer Kieferanomalie mit Kieferchirurgie', 'only for a severe jaw anomaly needing jaw surgery')]],
      alert: T(l, 'Honorar für die gesamte Behandlung samt Retention, ohne Brackets, Material, Labor und Diagnostik.', 'Fee for the whole treatment including retention, excluding brackets, material, lab work and diagnostics.'),
      go: [T(l, 'Beide Kiefer und Brackets rechnen: Zahnspange für Erwachsene →', 'Add both jaws and brackets: braces for adults →'), T(l, '/de/zahnspange-erwachsene-kosten/', '/en/adult-braces-cost/')],
      details: T(l, 'Mittel: mindestens drei, hoch: mindestens vier der fünf Kriterien der GOZ (bewegte Zahngruppen, Ausmaß über 2 mm, Art der Bewegung, Richtung, zusätzliche Verankerung). Den Umfang nennt Ihr Behandlungsplan.', 'Medium: at least three, major: at least four of the five GOZ criteria (tooth groups moved, movement over 2 mm, type of movement, direction, extra anchorage). Your treatment plan states the extent.'),
      sources: quellen,
    };
  },
});
