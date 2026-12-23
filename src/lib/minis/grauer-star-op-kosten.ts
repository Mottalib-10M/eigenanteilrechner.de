/** Cataracte : GKV (Zuzahlung + Mehrkosten lentille) ou privé (GOÄ 1375). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, P, EX, exemple, faktorInput, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Grauer Star: was Sie selbst zahlen', 'Cataract surgery: what you pay yourself'), cta: '', exemple: exemple(l, 'person'), sansEnsuite: "Kassenleistung ohne Antrag ; le déroulé de l'achat d'une Sonderlinse (accord avec la clinique) n'est dans aucune source lue",
  inputs: [
    { id: 'gkv', label: T(l, 'Versichert', 'Insured'), def: 1, options: [{ value: '1', label: T(l, 'gesetzlich', 'statutory') }, { value: '0', label: T(l, 'privat oder Selbstzahler', 'private or self-paying') }] },
    { id: 'augen', liste: true, label: T(l, 'Augen', 'Eyes'), def: 1, options: [{ value: '1', label: '1' }, { value: '2', label: '2' }] },
    { id: 'mehr', label: T(l, 'Aufpreis Sonderlinse je Auge', 'Premium lens surcharge per eye'), def: EX.mehrkosten_linse, unit: '€', max: 10000 },
    { id: 'tage', label: T(l, 'Nächte im Krankenhaus', 'Nights in hospital'), def: 0, max: 60, showIf: (v) => v.gkv === 1 },
    // § 61 Satz 2 SGB V n. F. (BGBl. 2026 I Nr. 228) : 15 € par jour à partir du 1.1.2027.
    { id: 'ab2027', label: T(l, 'Aufenthalt im Krankenhaus', 'Hospital stay'), def: 0, defDepuis: { date: '2027-01-01', def: 1 }, options: [{ value: '0', label: '2026' }, { value: '1', label: T(l, 'ab 1.1.2027', 'from 1 Jan 2027') }], showIf: (v) => v.gkv === 1 && v.tage > 0 },
    { ...faktorInput(l, EX.faktorZ), showIf: (v) => v.gkv === 0 },
  ],
  run: (v) => {
    const r = M.grauerStar({ gkv: v.gkv === 1, augen: v.augen, faktor: v.faktor, tage: v.tage, mehrkosten: v.mehr, ab2027: v.ab2027 === 1 });
    return {
      head: [T(l, 'Sie zahlen', 'You pay'), eur(r.summe, l)],
      rows: v.gkv === 1 ? [[T(l, 'Operation und Standardlinse', 'Operation and standard lens'), eur(0, l)], [T(l, 'Zuzahlung Krankenhaus', 'Hospital co-payment'), eur(r.zuzahlung, l)], [T(l, 'Aufpreis Sonderlinse', 'Premium lens surcharge'), eur(r.mehrkosten, l)]]
        : [[T(l, 'Operation (GOÄ 1375)', 'Operation (GOÄ 1375)'), eur(r.honorar, l)], [T(l, 'Aufpreis Sonderlinse', 'Premium lens surcharge'), eur(r.mehrkosten, l)]],
      details: T(l, `Ambulant fällt keine Zuzahlung an; stationär ${eur(P.zuzahlung.stationaer_tag, l)} je Kalendertag (ab 1. Januar 2027: ${eur(P.ab_2027.zuzahlung_stationaer_tag, l)}), höchstens ${P.zuzahlung.max_tage} Tage im Jahr, ab 18 Jahren. Privat: ohne Narkose, Voruntersuchung und Linse als Auslage.`, `No co-payment as an outpatient; as an inpatient ${eur(P.zuzahlung.stationaer_tag, l)} per calendar day (from 1 January 2027: ${eur(P.ab_2027.zuzahlung_stationaer_tag, l)}), ${P.zuzahlung.max_tage} days a year at most, from age 18. Private: excludes anaesthesia, the pre-operative examination and the lens billed as an expense.`),
      sources: T(l, '§ 39 Abs. 4 und § 61 Satz 2 SGB V; ab 1.1.2027: § 61 in der Fassung des GKV-Beitragssatzstabilisierungsgesetzes (BGBl. 2026 I Nr. 228); § 5 GOÄ, GOÄ Nr. 1375.', 's. 39(4) and s. 61 sentence 2 SGB V; from 1 Jan 2027: s. 61 as amended by the contribution stabilisation act (Federal Law Gazette 2026 I No. 228); s. 5 GOÄ, GOÄ item 1375.'),
    };
  },
});
