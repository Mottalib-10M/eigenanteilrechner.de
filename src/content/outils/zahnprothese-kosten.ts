import { defineGuide } from '../../lib/guide-types';
export default defineGuide({
  id: 'zahnprothese-kosten', group: 'zahnersatz', order: 13, mini: 'zahnprothese-kosten',
  related: ['teleskopprothese-kosten', 'vollprothese-ohne-bonusheft', 'zahnersatz-haertefall'], sources: ['sgb5_55', 'kzbv2026'],
  de: {
    slug: 'zahnprothese-kosten', nav: 'Teilprothese', card: 'Befund 3.1 je Kiefer und Metallbasis 4.5: Ihr Anteil an der Teilprothese.',
    title: 'Zahnprothese Kosten 2026: Teilprothese, Festzuschuss, Anteil',
    description: 'Was kostet eine Zahnprothese 2026? Teilprothese mit Befund 3.1 je Kiefer, Metallbasis 4.5, Bonusheft 70 oder 75 %, Härtefall: Ihr Eigenanteil in einer Minute.',
    h1: 'Zahnprothese (Teilprothese): Kosten und Festzuschuss je Kiefer',
    intro: 'Zahnprothese Kosten 2026, nachgerechnet: Ein oder zwei Kiefer, Metallbasis, Bonusheft und Planbetrag: der Rechner zeigt, was Ihnen bleibt.',
    resume: (h) => `Lassen sich Lücken nicht mehr mit einer Brücke schließen, etwa weil hinten keine Zähne mehr stehen (Freiendsituation), ist die Regelversorgung eine herausnehmbare Teilprothese. Die Kasse zahlt dafür je Kiefer den Festzuschuss des Befunds 3.1: ${h.eur2(h.M.festzuschuss('3.1', 0))} ohne Bonus, ${h.eur2(h.M.festzuschuss('3.1', 1))} mit fünf und ${h.eur2(h.M.festzuschuss('3.1', 2))} mit zehn Jahren Bonusheft, ab 1. Januar 2026. Braucht die Prothese eine gegossene Metallbasis, kommt je Kiefer der Zuschlag 4.5 hinzu (${h.eur2(h.M.festzuschuss('4.5', 0))} ohne Bonus). Sind Eckzähne oder erste Prämolaren als Anker überkront, gibt es zusätzlich Befund 3.2; diese Kombination rechnet die Seite ${h.a('teleskopprothese-kosten', 'Teleskopprothese')}. Ihr Anteil ist der Planbetrag minus der Summe; im Härtefall zahlt die Kasse die Regelversorgung ganz. Der Rechner zeigt außerdem, was im Härtefall übrig bliebe. Er addiert alle Befunde, zieht sie vom Planbetrag ab und nennt den Rest.`,
    faqs: (h) => [
      { q: 'Zahlt die Kasse eine Teilprothese für beide Kiefer doppelt?', a: `Ja, 3.1 gilt je Kiefer: für beide Kiefer ohne Bonus ${h.eur2(h.M.festzuschuss('3.1', 0, 2))}. Kommt eine Metallbasis hinzu, gilt auch der Zuschlag 4.5 je Kiefer. Wie viele Kiefer versorgt werden, steht im Heil- und Kostenplan; der Rechner multipliziert die Beträge für Sie. Der Rechner oben zeigt den Betrag für Ihren eigenen Fall in einem Schritt.` },
      { q: 'Was ist eine Freiendsituation?', a: 'Eine Lücke, hinter der kein eigener Zahn mehr steht. Eine Brücke braucht einen Pfeiler auf beiden Seiten, deshalb ist hier die Prothese die Regelversorgung. Fehlen dagegen Zähne zwischen zwei eigenen Zähnen, kommt meist eine Brücke in Frage, mit eigenen Befunden. Welche Situation bei Ihnen vorliegt, beurteilt Ihre Praxis bei der Planung.' },
      { q: 'Gibt es einen Zuschuss für die Reparatur einer Prothese?', a: 'Ja, die Tabelle der Festzuschüsse führt Wiederherstellungs- und Erweiterungsbefunde (Gruppe 6). Welcher gilt, steht im Plan Ihrer Praxis. Auch für eine Unterfütterung gibt es Befunde in dieser Gruppe. Der Bonus aus dem Bonusheft erhöht diese Zuschüsse genauso wie bei einer neuen Prothese. Die Quellen zu allen Beträgen sind unten auf dieser Seite verlinkt.' },
    ],
    body: (h) => `<h2>Zahnprothese Kosten: Die Befunde</h2>
${h.table(['Befund', 'Beschreibung', '60 %', '70 %', '75 %'], ['3.1', '3.2', '4.5'].map((n) => [n, h.M.befund(n).de, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 1)), h.eur2(h.M.festzuschuss(n, 2))]), 'Festzuschüsse für Teilprothesen, ab 1. Januar 2026', ['l', 'l', 'r', 'r', 'r'])}
<h2>Warum die Prothese oft mehr kostet als der Zuschuss</h2>
<p>Der Zuschuss deckt den Anteil an der Regelversorgung. Wählen Sie eine Prothese mit Geschieben oder Teleskopen statt Klammern, ist das eine gleichartige Versorgung mit Mehrkosten, die Sie tragen. Die Laborkosten stehen im Plan getrennt; sie sind der größte Posten und lohnen den Vergleich.</p>
<h2>Bonus und Härtefall</h2>
<p>Für zwei Kiefer mit Metallbasis bringt das Bonusheft von 60 auf 75 % zusammen ${h.eur2(h.M.festzuschuss('3.1', 2, 2) + h.M.festzuschuss('4.5', 2, 2) - h.M.festzuschuss('3.1', 0, 2) - h.M.festzuschuss('4.5', 0, 2))} mehr. Bei geringem Einkommen prüfen Sie den ${h.a('zahnersatz-haertefall', 'Härtefall')}.</p>`,
  },
  en: {
    slug: 'partial-denture-cost', nav: 'Partial denture', card: 'Finding 3.1 per jaw and metal base 4.5: your share of a partial denture.',
    title: 'Partial denture cost in Germany 2026: subsidy and your share',
    description: 'What does a partial denture cost in Germany in 2026? Finding 3.1 per jaw, metal base 4.5, bonus booklet 70 or 75%, hardship rule: your own share in one minute.',
    h1: 'Partial dentures in Germany: the subsidy per jaw',
    intro: 'Partial denture cost in Germany 2026, worked out: one or both jaws, metal base, bonus booklet and plan total: the calculator shows what is left to you.',
    resume: (h) => `When gaps can no longer be closed with a bridge, for example because there are no teeth left at the back (a free-end gap), standard care in Germany is a removable partial denture. The insurer pays the fixed subsidy for finding 3.1 per jaw: ${h.eur2(h.M.festzuschuss('3.1', 0))} with no bonus, ${h.eur2(h.M.festzuschuss('3.1', 1))} with five and ${h.eur2(h.M.festzuschuss('3.1', 2))} with ten years of bonus booklet, from 1 January 2026. If the denture needs a cast metal base, supplement 4.5 is added per jaw (${h.eur2(h.M.festzuschuss('4.5', 0))} with no bonus). If canines or first premolars are crowned as anchors, finding 3.2 is added; that combination is covered on the ${h.a('teleskopprothese-kosten', 'telescope denture')} page. Your share is the plan total minus that sum; under the hardship rule the insurer pays standard care in full. The calculator also shows what would be left under the hardship rule.`,
    faqs: (h) => [
      { q: 'Does the insurer pay twice for partial dentures in both jaws?', a: `Yes, 3.1 applies per jaw: for both jaws with no bonus that is ${h.eur2(h.M.festzuschuss('3.1', 0, 2))}. If a metal base is added, supplement 4.5 also applies per jaw. The number of jaws treated appears on the treatment and cost plan; the calculator multiplies the amounts for you.` },
      { q: 'What is a free-end gap?', a: 'A gap with no natural tooth behind it. A bridge needs an abutment on both sides, so a denture is standard care here. If teeth are missing between two natural teeth instead, a bridge is usually possible, with its own findings. Which situation applies to you is for your practice to assess when planning.' },
      { q: 'Is there a subsidy for repairing a denture?', a: 'Yes, the fixed-subsidy table has repair and extension findings (group 6). Which one applies is shown on your practice’s plan. Relining also has findings in this group. The bonus from your bonus booklet raises these subsidies just as it does for a new denture.' },
    ],
    body: (h) => `<h2>Partial denture cost in Germany: the findings</h2>
${h.table(['Finding', 'Description', '60%', '70%', '75%'], ['3.1', '3.2', '4.5'].map((n) => [n, h.M.befund(n).en, h.eur2(h.M.festzuschuss(n, 0)), h.eur2(h.M.festzuschuss(n, 1)), h.eur2(h.M.festzuschuss(n, 2))]), 'Subsidies for partial dentures, from 1 January 2026', ['l', 'l', 'r', 'r', 'r'])}
<h2>Why a denture often costs more than the subsidy</h2>
<p>The subsidy covers a share of standard care. A denture with attachments or telescopes instead of clasps is same-type care with extra costs you bear. Lab costs appear separately on the plan; they are the largest item and worth comparing.</p>
<h2>Bonus and hardship</h2>
<p>For both jaws with a metal base, moving from 60 to 75% is worth ${h.eur2(h.M.festzuschuss('3.1', 2, 2) + h.M.festzuschuss('4.5', 2, 2) - h.M.festzuschuss('3.1', 0, 2) - h.M.festzuschuss('4.5', 0, 2))} in total. On a low income, check the ${h.a('zahnersatz-haertefall', 'hardship rule')}.</p>`,
  },
});
