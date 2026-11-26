import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'augen-lasern-krankenkasse', group: 'augen', order: 51, mini: 'augen-lasern-krankenkasse',
  related: ['augen-lasern-kosten', 'grauer-star-op-kosten', 'kuenstliche-befruchtung-kosten'], sources: ['gbaMVV', 'sgb5_33'],
  de: {
    slug: 'augen-lasern-krankenkasse', nav: 'Sehhilfe und Kasse', card: 'Alter und Dioptrien: ob die Kasse Brillengläser zahlt, und warum nicht das Lasern.',
    title: 'Augen lasern Krankenkasse: was die Kasse beim Sehen zahlt',
    description: 'Augen lasern und Krankenkasse: das Lasern zahlt die Kasse nicht, Brillengläser für Kinder immer, für Erwachsene ab 6 oder 4 Dioptrien. Ihr Anspruch geprüft.',
    h1: 'Augen lasern und Krankenkasse: Ihr Anspruch beim Sehen',
    intro: 'Augen lasern Krankenkasse 2026, nachgerechnet: Alter, Sphäre und Zylinder vom Brillenpass: der Rechner zeigt, ob die gesetzliche Kasse Gläser zahlt.',
    resume: (h) => `Die gesetzliche Krankenkasse zahlt das Augenlasern zur Korrektur einer Fehlsichtigkeit nicht. Ihr Beitrag zum Sehen sind Sehhilfen, geregelt in § 33 SGB V. Kinder und Jugendliche unter ${h.P.sehhilfen.alter_kinder} haben Anspruch auf Brillengläser; ab 14 Jahren gibt es neue Gläser nur, wenn sich die Sehstärke um mindestens 0,5 Dioptrien ändert. Erwachsene haben Anspruch nur, wenn sie wegen Kurz- oder Weitsichtigkeit mehr als ${h.P.sehhilfen.myopie_hyperopie_dpt} Dioptrien oder wegen einer Hornhautverkrümmung mehr als ${h.P.sehhilfen.astigmatismus_dpt} Dioptrien brauchen, oder bei einer schweren Sehbeeinträchtigung. Das Brillengestell zahlt die Kasse nie. Wer bei -4 Dioptrien über das Lasern nachdenkt, bekommt also auch für die Brille als Erwachsener nichts von der Kasse. Der Rechner prüft die Grenzen mit den Werten Ihres Brillenpasses. Für Kinder gilt keine Dioptriengrenze; maßgeblich ist allein die ärztliche Verordnung der Sehhilfe.`,
    faqs: (h) => [
      { q: 'Ab wie viel Dioptrien zahlt die Krankenkasse eine Brille?', a: `Für Erwachsene über ${h.P.sehhilfen.myopie_hyperopie_dpt} Dioptrien Kurz- oder Weitsichtigkeit oder über ${h.P.sehhilfen.astigmatismus_dpt} Dioptrien Hornhautverkrümmung; Kinder und Jugendliche unabhängig von der Stärke. Bei einer schweren Sehbeeinträchtigung besteht der Anspruch ebenfalls, unabhängig von den Dioptrien. Ab 14 Jahren gibt es neue Gläser nur bei einer Änderung um mindestens 0,5 Dioptrien.` },
      { q: 'Zahlt die Kasse Kontaktlinsen?', a: 'Nur in medizinisch zwingend erforderlichen Ausnahmefällen; sonst höchstens den Betrag, den sie für Brillengläser zahlen würde. Wählen Sie Kontaktlinsen, obwohl eine Brille genügt, zahlen Sie den Rest selbst. Die Indikationen für Kontaktlinsen legt der Gemeinsame Bundesausschuss fest. Verbindlich ist am Ende der Bescheid Ihrer Kasse oder die Rechnung der Praxis.' },
      { q: 'Zahlt die Kasse das Brillengestell?', a: 'Nein, das Gestell zahlen Sie immer selbst. Der Anspruch umfasst nach dem Gesetz ausdrücklich nicht die Kosten des Brillengestells. Das gilt für Kinder wie für Erwachsene. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.' },
    ],
    body: (h) => `<h2>Augen lasern Krankenkasse: Die Grenzen auf einen Blick</h2>
${h.table(['Fall', 'Anspruch auf Gläser'], [[`unter ${h.P.sehhilfen.alter_kinder} Jahren`, 'ja, ab 14 Jahren bei Änderung um mindestens 0,5 Dioptrien'], [`Erwachsen, Kurz- oder Weitsichtigkeit über ${h.P.sehhilfen.myopie_hyperopie_dpt} Dioptrien`, 'ja'], [`Erwachsen, Hornhautverkrümmung über ${h.P.sehhilfen.astigmatismus_dpt} Dioptrien`, 'ja'], ['Erwachsen, schwere Sehbeeinträchtigung', 'ja'], ['Erwachsen, sonst', 'nein']], 'Sehhilfen nach § 33 Abs. 2 SGB V', ['l', 'l'])}
<h2>Wie man den Brillenpass liest</h2>
<p>Sphäre (sph) ist die Kurz- oder Weitsichtigkeit, mit Minus bei Kurzsicht. Zylinder (cyl) ist die Hornhautverkrümmung. Maßgeblich ist das stärkere Auge. Bei -6,00 Dioptrien ist die Grenze noch nicht überschritten, bei -6,25 Dioptrien schon.</p>
<h2>Lasern als Selbstzahler</h2>
<p>Die Verfahren der refraktiven Augenchirurgie, zu denen das Augenlasern gehört, stehen in der Liste der Methoden, die Ärzte nicht auf Kosten der gesetzlichen Kassen erbringen dürfen (Richtlinie des Gemeinsamen Bundesausschusses, Anlage II Nr. 13). Was das Lasern kostet und nach wie vielen Jahren es sich gegenüber Brille und Linsen rechnet, zeigt ${h.a('augen-lasern-kosten', 'Augenlasern')}.</p>`,
  },
  en: {
    slug: 'laser-eye-surgery-health-insurance', nav: 'Glasses and insurance', card: 'Age and dioptres: whether the insurer pays for lenses, and why not for laser surgery.',
    title: 'Laser eye surgery and German health insurance: what is paid',
    description: 'Laser eye surgery and German insurance: surgery is not paid, spectacle lenses for children always and for adults above 6 or 4 dioptres. Check your rights.',
    h1: 'Laser eye surgery and German health insurance: your rights',
    intro: 'Laser eye surgery and German health insurance 2026, worked out: age, sphere and cylinder from your prescription: the calculator shows whether statutory insurance pays for lenses.',
    resume: (h) => `German statutory health insurance does not pay for laser eye surgery to correct refractive error. Its contribution to eyesight is visual aids, governed by s. 33 of Social Code Book V. Children and teenagers under ${h.P.sehhilfen.alter_kinder} are entitled to spectacle lenses; from age 14, new lenses only if the prescription changes by at least 0.5 dioptres. Adults are entitled only if they need more than ${h.P.sehhilfen.myopie_hyperopie_dpt} dioptres for short- or long-sightedness or more than ${h.P.sehhilfen.astigmatismus_dpt} dioptres for astigmatism, or have a severe visual impairment. The insurer never pays for the frame. So an adult at -4 dioptres thinking about laser surgery also gets nothing from the insurer for glasses. The calculator checks the limits with the values on your prescription. For children there is no dioptre threshold; only the prescription for the visual aid matters.`,
    faqs: (h) => [
      { q: 'From how many dioptres does German insurance pay for glasses?', a: `For adults above ${h.P.sehhilfen.myopie_hyperopie_dpt} dioptres of short- or long-sightedness or above ${h.P.sehhilfen.astigmatismus_dpt} dioptres of astigmatism; children and teenagers regardless of strength. A severe visual impairment also gives an entitlement, whatever the dioptres. From age 14, new lenses are paid only on a change of at least 0.5 dioptres.` },
      { q: 'Does the insurer pay for contact lenses?', a: 'Only in medically compelling exceptional cases; otherwise at most what it would pay for spectacle lenses. If you choose contact lenses although glasses would do, you pay the rest yourself. The Federal Joint Committee sets the indications for contact lenses. In the end, what binds is your insurer’s decision or the practice’s bill.' },
      { q: 'Does the insurer pay for the frame?', a: 'No, you always pay for the frame yourself. By law the entitlement expressly excludes the cost of the frame. That applies to children and adults alike. The sources for every amount are linked at the bottom of this page. The calculator above shows the amount for your own case in one step.' },
    ],
    body: (h) => `<h2>Laser eye surgery and German health insurance: the limits at a glance</h2>
${h.table(['Case', 'Entitled to lenses'], [[`under ${h.P.sehhilfen.alter_kinder}`, 'yes; from 14, on a change of at least 0.5 dioptres'], [`Adult, short- or long-sight above ${h.P.sehhilfen.myopie_hyperopie_dpt} dioptres`, 'yes'], [`Adult, astigmatism above ${h.P.sehhilfen.astigmatismus_dpt} dioptres`, 'yes'], ['Adult, severe visual impairment', 'yes'], ['Adult, otherwise', 'no']], 'Visual aids under s. 33(2) SGB V', ['l', 'l'])}
<h2>Reading your prescription</h2>
<p>Sphere (sph) is short- or long-sightedness, minus for short sight. Cylinder (cyl) is astigmatism. The stronger eye counts. At -6.00 dioptres the limit is not yet exceeded; at -6.25 dioptres it is.</p>
<h2>Laser surgery as a self-payer</h2>
<p>Refractive eye surgery, which includes laser surgery, is on the list of methods that doctors may not provide at the expense of statutory insurers (Federal Joint Committee guideline, Annex II no. 13). What laser surgery costs and after how many years it pays off against glasses and lenses is on ${h.a('augen-lasern-kosten', 'laser eye surgery')}.</p>`,
  },
});
