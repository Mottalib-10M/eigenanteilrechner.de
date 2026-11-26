import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'augen-lasern-kosten', group: 'augen', order: 50, mini: 'augen-lasern-kosten',
  related: ['augen-lasern-krankenkasse', 'grauer-star-op-kosten', 'mrt-kosten-privat'], sources: ['gbaMVV', 'sgb5_33'],
  de: {
    slug: 'augen-lasern-kosten', nav: 'Augenlasern', card: 'Preis laut Angebot gegen Brille und Linsen: nach wie vielen Jahren es sich rechnet.',
    title: 'Augen lasern Kosten 2026: wann sich der Preis rechnet',
    description: 'Augen lasern: Preis je Auge laut Angebot gegen Ihre Jahreskosten für Brille, Linsen und Pflegemittel. Gesamtpreis und Jahre bis zur Amortisation berechnet.',
    h1: 'Augen lasern: wann sich die Kosten rechnen',
    intro: 'Augen lasern Kosten 2026, nachgerechnet: Preis je Auge, Zahl der Augen und Ihre Jahreskosten für Sehhilfen: der Rechner zeigt Gesamtpreis und Amortisation.',
    resume: () => `Für das Lasern der Augen gibt es keinen amtlichen Preis: Kliniken nennen ihren Preis je Auge im Angebot, und genau diesen Betrag tippen Sie ein. Die gesetzliche Krankenkasse zahlt die Operation zur Korrektur einer Fehlsichtigkeit nicht; ihre Leistung für Sehhilfen beschränkt sich auf Brillengläser und in bestimmten Fällen Kontaktlinsen, bei Erwachsenen nur bei starker Fehlsichtigkeit. Ob es sich finanziell lohnt, hängt deshalb vor allem davon ab, was Sie heute jedes Jahr für Brille, Kontaktlinsen und Pflegemittel ausgeben. Der Rechner teilt den Gesamtpreis durch diese Jahreskosten und zeigt, nach wie vielen Jahren die Operation bezahlt ist. Zinsen, eine später trotzdem nötige Lesebrille und Nachbehandlungen sind nicht eingerechnet. Private Krankenversicherungen und Beihilfe regeln die Erstattung in ihren Bedingungen; diese Seite kennt Ihren Tarif nicht. Ob das Lasern für Ihre Augen medizinisch geeignet ist, klärt die Voruntersuchung, nicht dieser Rechner.`,
    faqs: () => [
      { q: 'Zahlt die gesetzliche Krankenkasse das Augenlasern?', a: 'Nein, nicht zur Korrektur einer Fehlsichtigkeit. Sie zahlt unter Bedingungen Brillengläser, siehe die Seite zum Kassenanspruch. Private Krankenversicherungen und die Beihilfe regeln die Erstattung in ihren eigenen Bedingungen. Der Rechner setzt den Kassenanteil deshalb auf null. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.' },
      { q: 'Kann ich die Kosten steuerlich absetzen?', a: 'Diese Seite rechnet keine Steuer. Ob die Operation als Krankheitskosten zählt, klärt Ihr Steuerberater. Bewahren Sie Rechnung und Zahlungsnachweis auf. Der Rechner zeigt den Gesamtpreis, mit dem Sie dabei rechnen. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.' },
      { q: 'Was zählt zu den jährlichen Sehhilfekosten?', a: 'Brillen umgelegt auf ihre Nutzungsdauer, Kontaktlinsen, Pflegemittel und Sonnenbrillen mit Stärke. Je höher diese jährlichen Kosten, desto schneller rechnet sich das Lasern. Zinsen und spätere Lesebrillen sind im Rechner nicht enthalten. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: () => `<h2>Augen lasern Kosten: So rechnet die Amortisation</h2>
<p>Gesamtpreis = Preis je Auge × Zahl der Augen. Jahre bis zur Amortisation = Gesamtpreis ÷ jährliche Kosten für Sehhilfen. Eine Brille für 600 €, die drei Jahre hält, zählt mit 200 € im Jahr; Monatslinsen mit Pflegemittel mit ihrem Jahresbetrag.</p>
<h2>Was im Angebot stehen sollte</h2>
<p>Voruntersuchung, Eingriff, Nachkontrollen, mögliche Nachkorrektur und ob der Preis je Auge oder für beide gilt. Fehlt eine Position, fragen Sie nach: sie kann später extra berechnet werden.</p>
<h2>Kassenleistung im Vergleich</h2>
<p>Was die gesetzliche Kasse an Sehhilfen zahlt, hängt von Alter und Dioptrien ab. Die Grenzen rechnet die Seite zum Kassenanspruch beim Sehen.</p>`,
  },
  en: {
    slug: 'laser-eye-surgery-cost', nav: 'Laser eye surgery', card: 'Quoted price against glasses and lenses: after how many years it pays off.',
    title: 'Laser eye surgery cost in Germany 2026: payback in years',
    description: 'Laser eye surgery in Germany: price per eye from your quote against your yearly spending on glasses, lenses and solution. Total price and payback years.',
    h1: 'Laser eye surgery in Germany: when the price pays off',
    intro: 'Laser eye surgery cost in Germany 2026, worked out: price per eye, number of eyes and your yearly spending on glasses: the calculator shows the total and the payback period.',
    resume: () => `Laser eye surgery has no official price in Germany: clinics state their price per eye on the quote, and that is the figure you type in. Statutory health insurance does not pay for surgery to correct refractive error; its cover for visual aids is limited to spectacle lenses and, in some cases, contact lenses, and for adults only with strong refractive error. Whether surgery pays off financially therefore depends mainly on what you spend each year today on glasses, contact lenses and care products. The calculator divides the total price by that yearly cost and shows after how many years the surgery has paid for itself. Interest, reading glasses that may still be needed later and follow-up treatment are not included. Private health insurance and civil-service allowances set reimbursement in their own terms; this page does not know your policy. Whether laser surgery suits your eyes medically is for the preliminary examination to decide, not this calculator.`,
    faqs: () => [
      { q: 'Does German statutory insurance pay for laser eye surgery?', a: 'No, not to correct refractive error. It pays for spectacle lenses under conditions; see the page on insurance cover. Private health insurers and civil-service allowances set reimbursement in their own terms. The calculator therefore sets the statutory share to zero. The calculator above shows the amount for your own case in one step.' },
      { q: 'Can I deduct the cost from tax?', a: 'This page does not calculate tax. Whether surgery counts as a medical expense is a question for a tax adviser. Keep the bill and proof of payment. The calculator shows the total price to work with. In the end, what binds is your insurer’s decision or the practice’s bill.' },
      { q: 'What counts as yearly visual-aid spending?', a: 'Glasses spread over their lifetime, contact lenses, care products and prescription sunglasses. The higher these yearly costs, the faster laser surgery pays off. Interest and later reading glasses are not included in the calculator. The sources for every amount are linked at the bottom of this page.' },
    ],
    body: () => `<h2>Laser eye surgery cost in Germany: how the payback is worked out</h2>
<p>Total = price per eye × number of eyes. Years to pay off = total ÷ yearly spending on visual aids. Glasses for €600 lasting three years count as €200 a year; monthly lenses with solution at their yearly cost.</p>
<h2>What the quote should show</h2>
<p>Preliminary examination, the procedure, check-ups, any re-treatment and whether the price is per eye or for both. If an item is missing, ask: it may be billed later.</p>
<h2>Insurance cover for comparison</h2>
<p>What statutory insurance pays towards visual aids depends on age and dioptres. The limits are worked out on the insurance cover page.</p>`,
  },
});
