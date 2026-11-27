/** KFO enfant (§ 29 SGB V) : 20 % / 10 % avancés, rendus à la fin ; Mehrleistungen à charge. */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, EX, exemple, yesNoOpts, pct, KFO_ZURUECK, KFO_MEHR, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Zahnspange beim Kind: was Sie vorstrecken', 'Child braces: what you pay up front'), cta: '', exemple: exemple(l, 'kind'), ensuite: { texte: `${KFO_ZURUECK(l)} ${KFO_MEHR(l)}` },
  inputs: [
    { id: 'kosten', label: T(l, 'Kassenleistung laut Behandlungsplan', 'Statutory amount on the treatment plan'), def: EX.kosten_kfo, unit: '€', max: 30000 },
    { id: 'zweites', label: T(l, 'Ist ein Geschwister schon in Behandlung?', 'Is a sibling already being treated?'), def: 0, options: yesNoOpts(l) },
    { id: 'mehr', label: T(l, 'Vereinbarte Mehrleistungen', 'Agreed extras'), def: 0, unit: '€', max: 20000, avance: true },
  ],
  run: (v) => {
    const r = M.kfoKind({ kosten: v.kosten, weiteresKind: !!v.zweites, mehrleistungen: v.mehr });
    return {
      head: [T(l, 'Ihr Anteil während der Behandlung', 'Your share during treatment'), eur(r.anteil, l)],
      rows: [[T(l, 'Satz', 'Rate'), pct(r.satz, l)], [T(l, 'Zurück nach erfolgreichem Abschluss', 'Refunded once treatment is completed'), eur(r.rueck, l)], [T(l, 'Bleibt endgültig bei Ihnen', 'Stays with you for good'), eur(r.endgueltig, l)]],
      details: T(l, 'Der Anteil wird an die Praxis gezahlt und von der Kasse erstattet, wenn die Behandlung im geplanten Umfang abgeschlossen ist. Mehrleistungen (zum Beispiel andere Brackets) erstattet sie nicht.', 'The share is paid to the practice and refunded by the insurer once treatment is completed as planned. Extras (other brackets, for example) are not refunded.'),
      sources: T(l, '§ 29 Abs. 2, 3, 5 und 7 SGB V; Anspruch nur für Versicherte, die bei Beginn noch nicht 18 sind (§ 28 Abs. 2 Satz 6).', 's. 29(2), (3), (5) and (7) SGB V; only for insured people under 18 when treatment starts (s. 28(2) sentence 6).'),
    };
  },
});
