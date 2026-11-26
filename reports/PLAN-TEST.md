# eigenanteilrechner.de — plan de test (testeurs naïfs), écrit le 2026-11-26

Site n° 26 : reste à charge chez le dentiste (Zahnersatz, GOZ), yeux, FIV, Allemagne. Langues : allemand (principale), anglais.

## Lancement
- Port : **6526** (`npm run preview` écoute sur 127.0.0.1:6526 ; `check-puis-captures.sh` lance le serveur lui-même).
- `--langue=de-DE` et `--site=eigenanteilrechner.de` (obligatoires). Un second tour en anglais est possible avec `--langue=en-GB` et les adresses `/en/…` (non prévu ici).
- Commande (sous le verrou, contrôles navigateur puis captures, en un passage) :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/eigenanteilrechner.de 6526 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/eigenanteilrechner.de/reports/test-naif-2026-11-XX/captures \
  --langue=de-DE --site=eigenanteilrechner.de \
  /de/ /de/zahnkrone-kosten/ /de/zahnersatz-haertefall/ /de/kuenstliche-befruchtung-kosten/ /de/zahnspange-kosten/ \
  --neuf '/de/zahnbruecke-kosten/|choisir=#zahnbruecke-kosten-zahnbruecke-kosten-fehlend=1|taper=#zahnbruecke-kosten-zahnbruecke-kosten-verbl=2|choisir=#zahnbruecke-kosten-zahnbruecke-kosten-bonus=1|taper=#zahnbruecke-kosten-zahnbruecke-kosten-rechnung=2150' \
  --neuf '/de/zahnkrone-kosten/|choisir=#zahnkrone-kosten-zahnkrone-kosten-verbl=1|choisir=#zahnkrone-kosten-zahnkrone-kosten-bonus=0|taper=#zahnkrone-kosten-zahnkrone-kosten-rechnung=750' \
  --neuf '/de/zahnersatz-haertefall/|taper=#zahnersatz-haertefall-zahnersatz-haertefall-einkommen=1450|taper=#zahnersatz-haertefall-zahnersatz-haertefall-ang=0|ouvrir=details[data-repli]|choisir=#zahnersatz-haertefall-zahnersatz-haertefall-befund=15|choisir=#zahnersatz-haertefall-zahnersatz-haertefall-bonus=0|taper=#zahnersatz-haertefall-zahnersatz-haertefall-rechnung=1100' \
  --neuf '/de/vollprothese-ohne-bonusheft/|taper=#vollprothese-ohne-bonusheft-vollprothese-ohne-bonusheft-rechnung=1100'
```

## Gestes de capture : ce site n'a PAS de boutons de choix
- Tous les choix sont des listes `<select>` réglées sur l'exemple (famille Weber) : geste **`choisir=#<id>=<valeur>`**, jamais `cliquer=[data-boutons] button` (aucun `[data-boutons]` dans le HTML ; voir « décision à prendre » du rapport de construction).
- Identifiant d'un champ : `#<id de la page>-<mini>-<champ>` (ex. `#zahnkrone-kosten-zahnkrone-kosten-bonus`) ; à l'accueil : `#accueil-zahnersatz-<champ>` (`befund`, `anzahl`, `bonus`, `rechnung`).
- Valeurs des listes : Bonusheft `0` = non ou moins de 5 ans, `1` = 5 à 9 ans, `2` = 10 ans et plus ; oui/non `1`/`0` ; Befund = rang dans la table KZBV (`0` = 1.1, `5` = 2.1, `15` = 4.2) ; lacune du pont `0` à `3` = 1 à 4 dents.
- Montants : `taper=#<id>=<nombre>` sans séparateur de milliers ; un facteur se tape `3,5` (virgule) en allemand.
- Les champs facultatifs du Härtefall (Befund, Bonusheft, Gesamtbetrag) sont dans un repli : `ouvrir=details[data-repli]` avant de les régler.
- Un geste qui redonne la valeur déjà affichée est compté « écran inchangé » (anomalie) : les cas ci-dessous ne règlent que ce qui diffère de l'exemple.

## Un cas par persona (tapé sur un téléphone neuf, `--neuf`)

### 1. Cœur de cible — Sabine, 45 ans, employée de bureau à Kassel, mariée, assurée à une caisse publique
À l'aise avec son téléphone, ne connaît rien au sujet, ne lit pas les longs paragraphes. Elle a reçu un Heil- und Kostenplan pour un pont : deux dents manquantes côte à côte, deux facettes visibles, 2 150 € au total ; elle va chez le dentiste chaque année depuis 7 ans. Sa question : « combien me reste-t-il à payer ? »
- Page : `/de/zahnbruecke-kosten/`. Tapé : dents manquantes = 2, facettes = 2, Bonusheft = 5 à 9 ans, total du plan = 2 150 €.
- Résultat attendu à l'écran : **« Sie zahlen selbst 1.228 € »** ; lignes Befund 2.2 = 736,29 €, Befund 2.7 × 2 = 185,42 €, Festzuschuss gesamt 921,71 € (Bonus 70 %), « Im Härtefall bliebe 833 € ».

### 2. Jeune pressé — Jonas, 24 ans, apprenti à Leipzig, très à l'aise avec les apps
Zappe s'il ne comprend pas en quelques secondes. Une couronne sur une dent de devant cassée, devis de 750 € ; pas de Bonusheft suivi. Sa question : « la caisse paie combien ? »
- Page : `/de/zahnkrone-kosten/`. Tapé : zone visible = oui, Bonusheft = non, total du plan = 750 €.
- Résultat attendu : **« Sie zahlen selbst 430 € »** ; Befund 1.1 = 239,03 €, Befund 1.3 = 80,66 €, Festzuschuss gesamt 319,69 € (ohne Bonus, 60 %), « Im Härtefall bliebe 217 € ».

### 3. Senior méfiant — Helga, 61 ans, veuve à Erfurt, pension de 1 450 € brut par mois, vit seule
Téléphone pour WhatsApp et la météo, lit lentement et couramment l'allemand, se méfie de l'e-mail, ne comprend pas les sigles. Il lui faut une prothèse complète du haut, devis de 1 100 € ; pas de Bonusheft. Sa question : « ai-je droit au Härtefall, et que me reste-t-il ? »
- Page : `/de/zahnersatz-haertefall/`. Tapé : revenus du foyer = 1 450 €, proches au foyer = 0 ; dans le repli : Befund 4.2 (mâchoire supérieure édentée), Bonusheft = non, total du plan = 1 100 €.
- Résultat attendu : **« Härtefall : Ja: Regelversorgung ganz bezahlt »** ; Ihre Einkommensgrenze 1.582 € ; Kasse zahlt 960,74 € ; Davon mehr als der normale Zuschuss 384,30 € ; Sie zahlen 139 €.
- Second essai (téléphone neuf) : `/de/vollprothese-ohne-bonusheft/`, total du plan = 1 100 € → **« Ohne Bonusheft zahlen Sie 524 € »** ; avec 5 ans : 427 € (Sie sparen 96 €) ; avec 10 ans : 379 € (Sie sparen 144 €).

## À dire aux testeurs
- Les captures de l'accueil et des quatre premières pages montrent l'exemple annoncé (famille Weber), pas leur cas ; leur cas est dans les captures qui suivent le « téléphone neuf ».
- Les pages au verdict (Härtefall, Sehhilfe) affichent « Geben Sie Ihre eigenen Angaben ein, um die Antwort zu sehen. » tant que rien n'est tapé : c'est voulu.
- Avant le site, la personne n'a vu qu'un résultat Google : titre « Zahnbrücke Kosten 2026: Festzuschuss je Lücke, Eigenanteil » (ou celui de sa page) et l'adresse eigenanteilrechner.de.

## À relire soi-même avant de lancer les testeurs
- La capture du cas 3 : le repli « Weitere Angaben ändern » est-il bien ouvert et le Befund 4.2 choisi (sinon le résultat reste celui de la couronne 1.1) ?
- La capture de `/de/zahnspange-kosten/` : le lien « Ihren Anteil in Euro rechnen: Zahnspange beim Kind → » est-il visible sous le résultat ?
- Les résultats attendus ci-dessus sortent des mini-simulateurs eux-mêmes (exécutés sous vitest avec ces valeurs le 2026-11-26), pas d'un navigateur : un écart à l'écran est un défaut à remonter.
