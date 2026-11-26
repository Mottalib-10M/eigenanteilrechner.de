import type { Locale } from './routes';
const de = {
  updatedOn: 'Aktualisiert am', editorialPolicy: 'Redaktionsgrundsätze', contactLabel: 'Kontakt', reviewedBy: 'Geprüft von',
  skipToContent: 'Zum Inhalt', mainNav: 'Hauptnavigation', breadcrumbLabel: 'Brotkrumen', breadcrumbHome: 'Start', menuOpen: 'Menü öffnen',
  faqTitle: 'Häufige Fragen', relatedCalculators: 'Passende Rechner', sourcesTitle: 'Quellen', writtenBy: 'Geschrieben von',
  asOf: 'Werte', lastUpdated: 'an der Quelle geprüft am', footerValidated: 'Quellen: SGB V und SGB IV, GOZ und GOÄ auf gesetze-im-internet.de, Festzuschussbeträge 2026 der KZBV, Informationsportal Kinderwunsch des Bundesfamilienministeriums, auf jeder Seite zitiert', footerBrowser: 'Ohne Konto · keine E-Mail · Rechnung im Browser · kostenlos',
  footerDisclaimer: 'Unabhängige Website von Radif Partners. Keine Krankenkasse, keine Behörde, keine Praxis: diese Website ersetzt keine ärztliche oder zahnärztliche Beratung, vermittelt keine Behandlung und verkauft keine Versicherung. Die Rechner beziffern Kosten und Zuschüsse nach Gesetz und Gebührenordnung; verbindlich sind der genehmigte Heil- und Kostenplan und der Bescheid Ihrer Kasse.', footerPopular: '', notFound: 'Diese Seite gibt es nicht.',
  readMore: 'Weiterlesen',
};
const en: typeof de = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Values', lastUpdated: 'checked at source on', footerValidated: 'Sources: German Social Code Books V and IV, the GOZ and GOÄ fee scales on gesetze-im-internet.de, the KZBV 2026 fixed-subsidy table, the Federal Family Ministry fertility portal, cited on every page', footerBrowser: 'No account · no email · worked out in your browser · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a health insurer, not a public authority, not a practice: this is not medical advice and does not replace your dentist or doctor; we arrange no treatment and sell no insurance. The calculators put figures on costs and subsidies under the law and the fee scales; what binds is the approved treatment plan and your insurer’s decision.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : de; }
