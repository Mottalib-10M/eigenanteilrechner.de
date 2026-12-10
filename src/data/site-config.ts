/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://eigenanteilrechner.de";
export const SITE_NAMES: Record<string, string> = {"de": "Eigenanteilrechner", "en": "Eigenanteilrechner"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "rechner";
export const LANG_TAGS: Record<string, string> = {"de": "de-DE", "en": "en-DE"};
export const OG_LOCALES: Record<string, string> = {"de": "de_DE", "en": "en_GB"};
export const LOCALE_TAG = 'de-DE';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
/** Date du dernier changement du contenu, tirée de git par scripts/date-maj.mjs (MASTERFACTORY IV.8.2). */
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"de": "Herausgeber unabhängiger Rechner zum Eigenanteil beim Zahnarzt, beim Augenarzt und in der Kinderwunschbehandlung: Festzuschuss, Bonusheft, Härtefall, GOZ und GOÄ", "en": "Publisher of independent calculators for what you pay yourself at the dentist, the eye doctor and in fertility treatment in Germany: fixed subsidy, bonus booklet, hardship rule, GOZ and GOÄ fees"};
export const AUTHOR_DESC: Record<string, string> = {"de": "Radif Partners liest für jeden Rechner die Quelle selbst: § 55 und § 27a SGB V, die Gebührenordnungen GOZ und GOÄ auf gesetze-im-internet.de, die Festzuschussbeträge 2026 der KZBV und die Bezugsgröße der Sozialversicherungs-Rechengrößenverordnung. Aus diesen Regeln rechnet der Browser Ihren Festzuschuss, Ihre Härtefall-Grenze und das Honorar nach Gebührenordnung. Wir geben keinen medizinischen Rat, vermitteln keine Praxis und verkaufen keine Versicherung.", "en": "Radif Partners reads the source behind every calculator itself: sections 55 and 27a of the German Social Code Book V, the GOZ and GOÄ fee scales on gesetze-im-internet.de, the 2026 fixed-subsidy amounts published by the KZBV and the reference value of the social-insurance ordinance. From those rules your browser works out your fixed subsidy, your hardship threshold and the fee under the official scale. We give no medical advice, refer you to no practice and sell no insurance."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"de": ["Festzuschuss für Zahnersatz nach § 55 SGB V", "Bonusheft 70 und 75 Prozent", "Härtefallregelung und gleitende Härtefallregelung beim Zahnersatz", "Befundbezogene Festzuschüsse von G-BA und KZBV", "Gebührenordnung für Zahnärzte (GOZ)", "Gebührenordnung für Ärzte (GOÄ)", "Kieferorthopädie und Eigenanteil nach § 29 SGB V", "Künstliche Befruchtung nach § 27a SGB V"], "en": ["Fixed subsidy for dentures in Germany (s. 55 SGB V)", "German dental bonus booklet, 70 and 75 per cent", "Hardship rule for dentures in Germany", "Findings-based fixed subsidies (G-BA, KZBV)", "German dental fee scale (GOZ)", "German medical fee scale (GOÄ)", "Orthodontics and the patient share (s. 29 SGB V)", "Fertility treatment cover in Germany (s. 27a SGB V)"]};
export const CONTACT_EMAIL = "kontakt@eigenanteilrechner.de";
export const THEME_COLOR = '#9E1B1B';
export const LOGO_SYMBOL = 'EA';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-WXLMRB4PQ8';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkwxna4ua9';
export const INDEXNOW_KEY = '3840aa464b12738bdd588528a6788f32';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankreich / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "USt-IdNr.",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
