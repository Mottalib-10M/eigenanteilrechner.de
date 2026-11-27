/** Augenlasern contre lunettes/lentilles : amortissement en années (devis du lecteur). */
import type { MiniSpec } from '../mini-types';
import * as M from '../engine/index';
import { T, eur, EX, exemple, num, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Lohnt sich das Lasern gegenüber Brille und Linsen?', 'Does laser surgery pay off against glasses and lenses?'), cta: '', exemple: exemple(l, 'person'), sansEnsuite: "Augenlasern ist keine Kassenleistung (G-BA, MVV-RL Anlage II Nr. 13) : aucun antrag ni démarche officielle à indiquer, le prix est celui de l'offre",
  inputs: [
    { id: 'preis', label: T(l, 'Preis je Auge laut Angebot', 'Price per eye on your quote'), def: EX.preis_auge, unit: '€', max: 10000 },
    { id: 'augen', liste: true, label: T(l, 'Augen', 'Eyes'), def: 2, options: [{ value: '1', label: '1' }, { value: '2', label: '2' }] },
    { id: 'jahr', label: T(l, 'Brille, Linsen, Pflegemittel pro Jahr', 'Glasses, lenses and solution per year'), def: EX.jahres_brille, unit: '€', max: 5000 },
  ],
  run: (v) => {
    const r = M.lasernAmortisation({ preisAuge: v.preis, augen: v.augen, jahresKosten: v.jahr });
    return {
      head: [T(l, 'Gerechnet nach', 'Pays for itself after'), Number.isFinite(r.jahre) ? `${num(r.jahre, l, 1)} ${T(l, 'Jahren', 'years')}` : T(l, 'nie', 'never')],
      rows: [[T(l, 'Gesamtpreis', 'Total price'), eur(r.gesamt, l)], [T(l, 'Gesetzliche Kasse zahlt', 'Statutory insurer pays'), eur(0, l)]],
      details: T(l, 'Ohne Zinsen und ohne Lesebrille im Alter, die oft trotzdem nötig wird. Ob eine private Versicherung zahlt, steht in Ihrem Tarif.', 'No interest counted, and no reading glasses later in life, which are often still needed. Whether private insurance pays depends on your policy.'),
      sources: T(l, 'Eigene Rechnung aus Ihren Beträgen; Kassenleistung: § 33 SGB V (Sehhilfen).', 'Our arithmetic on your figures; statutory cover: s. 33 SGB V (glasses).'),
    };
  },
});
