/** Aligner : devis tapé − part de la caisse indiquée sur le plan (enfant, Mehrleistung § 29 Abs. 5), par mois. */
import type { MiniSpec } from '../mini-types';
import { T, eur, EX, exemple, KFO_MEHR, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Aligner: was nach der Kasse bleibt', 'Aligners: what is left after the insurer'), cta: '', exemple: exemple(l), ensuite: { texte: KFO_MEHR(l) },
  inputs: [
    { id: 'kosten', label: T(l, 'Preis laut Angebot', 'Price on your quote'), def: EX.kosten_aligner, unit: '€', max: 30000 },
    { id: 'kasse', label: T(l, 'Davon Kassenleistung laut Plan', 'Of which statutory amount on the plan'), def: 0, unit: '€', max: 30000, help: T(l, '0 bei Erwachsenen ohne schwere Kieferanomalie', '0 for adults without a severe jaw anomaly') },
    { id: 'monate', label: T(l, 'Dauer in Monaten', 'Length in months'), def: 18, max: 60 },
  ],
  run: (v) => {
    const rest = Math.max(0, v.kosten - Math.min(v.kasse, v.kosten));
    return {
      head: [T(l, 'Sie zahlen selbst', 'You pay yourself'), eur(rest, l)],
      rows: [[T(l, 'Pro Monat verteilt', 'Spread per month'), eur(v.monate > 0 ? rest / v.monate : rest, l)], [T(l, 'Anteil der Kasse', 'Insurer’s part'), eur(Math.min(v.kasse, v.kosten), l)]],
      details: T(l, 'Bei Kindern zahlt die Kasse nur die vergleichbare Kassenleistung; die Aligner gelten dann als Mehrleistung, deren Mehrkosten Sie tragen. Für Erwachsene zahlt sie nur bei schweren Kieferanomalien, die eine kombinierte Behandlung mit Kieferchirurgie brauchen.', 'For children the insurer pays only the comparable statutory treatment; aligners then count as an extra whose additional cost you bear. For adults it pays only for severe jaw anomalies needing combined surgical treatment.'),
      sources: T(l, '§ 29 Abs. 5 und 7, § 28 Abs. 2 Satz 6 und 7 SGB V.', 's. 29(5) and (7), s. 28(2) sentences 6-7 SGB V.'),
    };
  },
});
