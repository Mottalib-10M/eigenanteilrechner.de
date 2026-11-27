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

## Gestes de capture (mis à jour le 2026-11-27, correctif D)
- Commande exacte du passage : `reports/logs/passage-D.sh <dossier du tour>` (port `auto`, `--sans-statique`).
- Choix de 5 options au plus = **boutons** `[data-boutons] [data-choix=<valeur>]` ; plusieurs groupes dans un outil : `cliquer=fieldset:has-text("<mot du libellé>") [data-choix="X"]` (Bonusheft, « sichtbaren », « Bürgergeld »).
- Restent des listes `<select>` (geste `choisir=#<id>=<valeur>`, par VALEUR) : Befund (48 options), et les choix de nombres gardés en liste par l'éditeur (`liste: true` : yeux, essai, canaux, mâchoires, année, dents du pont, surfaces, dents restantes).
- Sans valeur d'avance (pas de résultat avant le choix) : Härtefall « Bürgergeld… ? » (1 = Nein, 2 = Ja), FIV « Verheiratet? » (champ `ehe`, 1 = Nein, 2 = Ja), Zahnspange « Alter bei Beginn » (1 = unter 18, 2 = ab 18).
- Härtefall : Befund, Bonusheft et Gesamtbetrag ne sont plus dans un repli (`decisif`) : plus de `ouvrir=details[data-repli]`.
- Valeurs : Bonusheft `0` = non ou moins de 5 ans, `1` = 5 à 9 ans, `2` = 10 ans et plus ; Befund = rang dans la table KZBV (`0` = 1.1, `15` = 4.2) ; lacune du pont `0` à `3` = 1 à 4 dents.
- Montants : `taper=#<id>=<nombre>` sans séparateur de milliers.

## Un cas par persona (tapé sur un téléphone neuf, `--neuf`)

### 1. Cœur de cible — Sabine, 45 ans, employée de bureau à Kassel, mariée, assurée à une caisse publique
À l'aise avec son téléphone, ne connaît rien au sujet, ne lit pas les longs paragraphes. Elle a reçu un Heil- und Kostenplan pour un pont : deux dents manquantes côte à côte, deux facettes visibles, 2 150 € au total ; elle va chez le dentiste chaque année depuis 7 ans. Sa question : « combien me reste-t-il à payer ? »
- Page : `/de/zahnbruecke-kosten/`. Tapé : dents manquantes = 2, facettes = 2, Bonusheft = 5 à 9 ans, total du plan = 2 150 €.
- Résultat attendu à l'écran : **« Sie zahlen selbst 1.228 € »** ; lignes Befund 2.2 = 736,29 €, Befund 2.7 × 2 = 185,42 €, Kasse zahlt (Festzuschuss) 921,71 € (mit Bonus: 70 % der Regelversorgung), « Bei geringem Einkommen (Härtefall) blieben 833 € », lien Härtefall.

### 2. Jeune pressé — Jonas, 24 ans, apprenti à Leipzig, très à l'aise avec les apps
Zappe s'il ne comprend pas en quelques secondes. Une couronne sur une dent de devant cassée, devis de 750 € ; pas de Bonusheft suivi. Sa question : « la caisse paie combien ? »
- Page : `/de/zahnkrone-kosten/`. Tapé : zone visible = oui, Bonusheft = non, total du plan = 750 €.
- Résultat attendu : **« Sie zahlen selbst 430 € »** ; Befund 1.1 = 239,03 €, Befund 1.3 = 80,66 €, Kasse zahlt (Festzuschuss) 319,69 € (ohne Bonus: 60 % der Regelversorgung), « Bei geringem Einkommen (Härtefall) blieben 217 € ».

### 3. Senior méfiant — Helga, 61 ans, veuve à Erfurt, pension de 1 450 € brut par mois, vit seule
Téléphone pour WhatsApp et la météo, lit lentement et couramment l'allemand, se méfie de l'e-mail, ne comprend pas les sigles. Il lui faut une prothèse complète du haut, devis de 1 100 € ; pas de Bonusheft. Sa question : « ai-je droit au Härtefall, et que me reste-t-il ? »
- Page : `/de/zahnersatz-haertefall/`. Tapé : revenus du foyer = 1 450 €, proches au foyer = 0, prestation sociale = Nein ; Befund 4.2 (mâchoire supérieure édentée), Bonusheft = non, total du plan = 1 100 €.
- Résultat attendu : **« Härtefall: Ja: Regelversorgung ganz bezahlt »** en gros ; dessous « Ihre Einkommensgrenze: 1.582 € » ; Kasse zahlt 960,74 € ; Davon mehr als der normale Zuschuss 384,30 € ; Sie zahlen 139 €.
- Puis, sur le même téléphone : `/de/vollprothese-ohne-bonusheft/`, total du plan = 1 100 € → **« Ohne Bonusheft zahlen Sie 524 € »** ; avec 5 ans : 427 € (Sie sparen 96 €) ; avec 10 ans : 379 € (Sie sparen 144 €) ; « Bei geringem Einkommen (Härtefall) 139 € », phrase et lien « Härtefall prüfen » sous le résultat.

## À dire aux testeurs
- Les captures de l'accueil et des quatre premières pages montrent l'exemple annoncé (famille Weber), pas leur cas ; leur cas est dans les captures qui suivent le « téléphone neuf ».
- Les pages Härtefall, Kinderwunsch et Zahnspange n'affichent aucun résultat tant que la question décisive (prestation sociale, mariage, âge) n'a pas de réponse : c'est voulu. Sous chaque résultat : la ligne « étape suivante ».
- Avant le site, la personne n'a vu qu'un résultat Google : titre « Zahnbrücke Kosten 2026: Festzuschuss je Lücke, Eigenanteil » (ou celui de sa page) et l'adresse eigenanteilrechner.de.

## À relire soi-même avant de lancer les testeurs
- La capture du cas 3 : le Befund 4.2 est-il choisi (sinon le résultat reste celui de la couronne 1.1) ?
- La capture de `/de/zahnspange-kosten/` : le lien « Ihren Anteil in Euro rechnen: Zahnspange beim Kind → » est-il visible sous le résultat ?
- Les résultats attendus ci-dessus sortent des mini-simulateurs eux-mêmes (exécutés sous vitest avec ces valeurs le 2026-11-26), pas d'un navigateur : un écart à l'écran est un défaut à remonter.
