# Test naïf de eigenanteilrechner.de : Sabine (pont, 2 150 €, Bonusheft depuis 7 ans)

**Verdict :** sa réponse est sur la page Zahnbrücke. Elle la lit en grand : **« Sie zahlen selbst 1.228 € »**, avec le détail juste en dessous.
- **Ce qui marche :** une fois sur la bonne page, il suffit de 4 champs et le chiffre s'affiche tout de suite.
- **Ce qui coince :**
  - Le « (Bonus 70 %) » placé à côté de 921,71 € est déroutant.
  - La ligne « Im Härtefall bliebe 833 € » arrive sans explication.
  - Le calcul de l'accueil, utilisé pour un pont, donne un résultat faux.

---

## 1. Concept

**Après 5 secondes (accueil, 01-accueil-1) :** « Zahnersatz: was die Kasse zahlt und was Ihnen bleibt ». Elle comprend tout de suite que le site calcule ce qui reste à payer chez le dentiste. Le logo (une dent avec un €) et le nom « Eigenanteilrechner » vont dans le même sens. C'est clair.

Si elle arrive directement depuis Google sur la page Zahnbrücke (07), c'est un peu moins net. Le titre « Zahnbrücke: Festzuschuss nach Lückengröße » parle de la part de la caisse, pas de ce qu'elle paie. « Lückengröße » est du jargon. Le sous-titre au-dessus du calcul, « Eigenanteil für eine Brücke », rattrape le coup.

**Après 2 minutes :** c'est un outil gratuit. On y recopie quelques lignes de son Heil- und Kostenplan et on obtient la part de la caisse et sa propre part. La mention « Herausgegeben von Radif Partners, unabhängig, ohne Verbindung zu Krankenkasse » et la date de vérification la rassurent.

Le menu la trouble un peu : il propose aussi Augenlasern, MRT privat et Kinderwunsch. « C'est un site sur les dents ou sur tout ? »

- **Pour qui ?** Les assurés d'une caisse publique qui ont un devis dentaire en main. C'est clair.
- **Bénéfice concret :** savoir avant d'accepter le devis combien sortira de sa poche. Elle l'obtient.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le chiffre final, non pour le détail.**

Le gros montant en gras se comprend sans effort. L'explication décroche à trois endroits :
- **Les mots de l'administration** : « Befund 2.2 », « Befund 2.7 × 2 », « Festzuschuss », « Regelversorgung », « Härtefall ».
- **Le pourcentage** : elle lit « 921,71 € (Bonus 70 %) » et calcule 70 % de 2 150 € = 1 505 €. Les chiffres ne collent pas, elle doute.
- **Les blocs de texte** : les paragraphes sous le calcul sont longs et techniques (« 40 % der Bezugsgröße »…). Elle ne les lit pas.

## 3. Parcours écran par écran

- **01-accueil-1 / suite1.** *Compris :* le titre et le gros « 601 € ». *Coince :*
  - « Befund laut Heil- und Kostenplan » avec la valeur « 1.1 · Krone… ». Elle ne sait pas où chercher ce numéro sur son plan. L'aide « Die Nummer steht in Ihrem Plan neben jedem Zahn » l'aide un peu.
  - « Anzahl (Zähne, Lücken oder Kiefer) » est flou.
  - Le gros 601 € la fait sursauter une demi-seconde. Le pavé en gras « Beispiel Familie Weber: Anna (38) und Tom (41)… 3.600 € brutto im Monat » est long. Elle n'en retient que « Beispiel ».
- **01-accueil-replis.** *Coince :* dans la liste des Befunde, elle trouve « 2.2 · Brücke: Lücke mit 2 fehlenden Zähnen » et « 2.7 · Verblendung eines Brückenglieds ». Mais on ne peut choisir qu'**un seul** Befund. Avec 2.2 et 2 150 €, elle obtiendrait un résultat faux, sans les facettes et sans que rien ne l'avertisse.
- **01-accueil-suite2/3.** *Compris :* les cartes de liens, avec « Zahnbrücke » bien visible sous « Zahnersatz ». C'est là qu'elle irait cliquer.
- **01-accueil-suite4/5.** *Compris :* les questions fréquentes sont lisibles. « Zahlt die Kasse 80 Prozent nach zehn Jahren Bonusheft? » l'intrigue.
- **02-menu.** *Compris :* le menu est bien rangé et « Zahnbrücke » se trouve vite. *Coince :* « Augen, MRT » et « Kinderwunsch » brouillent l'idée d'un site dentaire.
- **03-Zahnkrone.** *Compris :* même formulaire, plus simple que l'accueil. *Coince :* « Im sichtbaren Bereich (15-25, 34-44)? », car elle ne connaît pas la numérotation des dents. Ce n'est pas sa situation ; elle passerait vite.
- **04-Härtefall.** *Coince :*
  - Le verdict dit « Geben Sie Ihre eigenen Angaben ein, um die Antwort zu sehen ». Pourtant, juste en dessous, on lit « Kasse zahlt 298,79 € », « Sie zahlen 601 € ». C'est contradictoire : la réponse est cachée, mais les chiffres sont là.
  - « Weitere Angaben ändern (freiwillig, mit Beispielwerten vorbelegt) » suppose une couronne à 900 €. Si elle ne l'ouvre pas, le calcul porte sur une autre personne.
  - Là encore, un seul Befund est possible, donc pas son pont.
- **05-künstliche Befruchtung.** Hors sujet pour elle. *Coince :* le même exemple Weber, avec « Bonusheft seit 10 Jahren », apparaît sur une page de fertilité. C'est incohérent et ça décrédibilise un peu l'exemple.
- **06-Zahnspange.** Hors sujet. Le gros « 20 % » est lisible.
- **07-Zahnbrücke, son cas.** *Compris :* 4 champs à son niveau (fehlende Zähne 2, Verblendungen 2, Bonusheft 5 bis 9 Jahre, Gesamtbetrag 2.150 €), puis « Sie zahlen selbst 1.228 € ». Elle vérifie à la main : 2 150 − 921,71 = 1 228. Ça tombe juste, elle est rassurée. *Coince :*
  - « (Bonus 70 %) » : 70 % de quoi ?
  - « Im Härtefall bliebe 833 € » : est-ce pour elle ? Elle ne sait pas ce qu'est un Härtefall. Faut-il faire une demande ?
  - « Verblendungen im sichtbaren Bereich » : faut-il compter les facettes des dents piliers ou seulement celles des dents remplacées ? Le texte dit « je verblendetem Brückenglied », mais il est caché plus bas.
  - Dans « Ausführlich » (replis-suite3), le tableau ne montre que **60 % et 75 %**. Sa ligne à 70 % (736,29 €) n'y figure pas, elle ne peut pas vérifier.
- **08-Zahnkrone (autre cas).** C'est cohérent avec 07, et le libellé « 319,69 € (ohne Bonus, 60 %) » est plus explicite.
- **09-Härtefall (autre cas).** « Ja: Regelversorgung ganz bezahlt », puis « Sie zahlen 139 € ». Pour une profane, « ganz bezahlt » et « vous payez 139 € » se contredisent, et rien ne l'explique à côté du résultat.
- **10-Vollprothese (autre cas).** C'est la meilleure présentation : « Mit 5 Jahren Bonusheft (70 %) 427 € · Sie sparen 96 € ». Ce comparatif manque sur la page Brücke.

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence /5 |
|---|---|---|---|---|
| Calcul Zahnbrücke (07) | Oui (Google, menu, cartes) | Oui pour le total, partiellement pour le détail | Oui, c'est sa réponse | 4 |
| Calcul de l'accueil (Befund au choix) | Oui, c'est le premier écran | Non : numéros de Befund, un seul choix possible | Non : piège pour un pont | 2 |
| Ligne « Im Härtefall bliebe » | Oui | Non | Non, voire inquiétant ou trompeur | 2 |
| Page Härtefall | Oui (menu, cartes) | À moitié : verdict caché mais chiffres affichés | Faible : elle gagne trop, et elle ne peut pas y saisir son pont | 2 |
| Details / Quellen (replis) | Oui | Details oui ; Quellen sont du jargon juridique | Rassure | 3 |
| « Ausführlich » (tableaux) | Oui | Moyen | Non : son taux de 70 % manque | 2 |
| Häufige Fragen | Oui | Oui | « Lohnt sich das Bonusheft bei einer Brücke? » l'intéresse | 4 |
| Menu ☰ | Oui | Oui | Oui | 4 |
| Lien « Heil- und Kostenplan … prüfen » | Seulement en bas de page | Oui | Potentiellement très utile, mais enterré | 2 |

## 5. Enchaînement et navigation

- **Le chemin idéal marche.** Google « Zahnbrücke Kosten 2026 » mène à la page Brücke, puis au résultat en moins d'une minute.
- **Depuis l'accueil, c'est un détour.** Elle voit d'abord un calcul de couronne (Weber), avec une liste de Befunde où le pont figure mais ne peut pas être calculé correctement. Le lien « Zahnbrücke » n'apparaît qu'au 3e écran. Rien ne dit en haut « Pont ? Couronne ? Prothèse ? Choisissez votre cas ».
- **Les pages ne se ressemblent pas.**
  - Le comparatif « Ohne Bonusheft wären es » existe sur l'accueil mais pas sur Brücke.
  - « Im Härtefall (100 %) » sur l'accueil devient « Im Härtefall bliebe » ailleurs.
  - Le tableau Krone a 4 taux, celui de Brücke en a 2.
- **L'exemple Weber se répète sur chaque page.** Le long pavé en gras revient même là où il n'a aucun sens (fertilité).
- **Le bas des pages est identique partout** (questions, Passende Rechner, Quellen, auteur). C'est cohérent et prévisible.

## 6. Difficultés classées

1. **07 : « Festzuschuss gesamt 921,71 € (Bonus 70 %) ».**
   - *Vécu :* elle calcule 70 % de 2 150 €, ça ne colle pas, elle croit à une erreur.
   - *Remplacer par :* « Die Kasse zahlt 921,71 € (fester Betrag; mit Ihrem Bonusheft 70 % statt 60 % der Kassenleistung, nicht 70 % Ihrer Rechnung) ».
   - Plus court : « Kasse zahlt: 921,71 € · fester Zuschuss, mit Bonus ».
2. **01 : le calcul de l'accueil ne gère qu'un seul Befund.**
   - *Vécu :* une personne avec un pont choisit 2.2, tape 2 150 € et obtient un montant faux, en sa défaveur, sans le savoir.
   - *Recommandation :* en haut de l'accueil, mettre un choix en gros boutons : « Krone · Brücke · Implantat · Prothese ». Ou afficher sous la liste : « Brücke mit Verblendungen? → Zahnbrücke-Rechner ». Remplacer le libellé « Befund laut Heil- und Kostenplan » par « Was steht in Ihrem Plan? ».
3. **07 : « Im Härtefall bliebe 833 € ».**
   - *Vécu :* « C'est pour moi ? Je dois demander quelque chose ? » Faux espoir ou confusion.
   - *Remplacer par :* « Nur bei geringem Einkommen (unter ca. 1.582 € brutto allein): 833 € → prüfen » avec un lien vers Härtefall. Ou replier cette ligne.
4. **07 : « Verblendungen im sichtbaren Bereich ».**
   - *Vécu :* elle ne sait pas si elle doit compter toutes les facettes ou seulement celles des dents manquantes.
   - *Remplacer par :* « Verblendete Ersatzzähne (Brückenglieder) vorne: wie viele? », avec une aide « Steht im Plan als Befund 2.7 ».
5. **04 : verdict caché mais chiffres affichés (« Sie zahlen 601 € »).**
   - *Vécu :* elle ne sait pas si elle a une réponse ou non.
   - *Recommandation :* masquer aussi les chiffres tant qu'elle n'a rien saisi, ou les griser avec la mention « Beispiel ».
   - Le Befund unique empêche aussi de saisir un pont : renvoyer vers les pages par soin.
6. **07 « Ausführlich » : le tableau Brücke n'a que 60 % et 75 %.**
   - *Vécu :* elle ne retrouve pas son 736,29 €.
   - *Recommandation :* afficher les 4 taux (60 / 70 / 75 / 100 %) comme sur la page Krone.
7. **07 : pas de comparatif « avec 10 ans de Bonusheft ».**
   - *Vécu :* elle en est à 7 ans et se demande ce qu'elle gagnerait en attendant. La page 10 le montre très bien, la page Brücke non.
   - *Ajouter :* « Mit 10 Jahren Bonusheft (75 %): … € · Sie sparen … € ».
8. **Titres et sous-titres en jargon (07, partout).**
   - « Zahnbrücke: Festzuschuss nach Lückengröße », suivi de « Zahnbrücke Kosten 2026, nachgerechnet: Fehlende Zähne, sichtbare Verblendungen… ». Elle ne lit pas.
   - *Remplacer par :* « Zahnbrücke: was Sie selbst zahlen » et « 4 Angaben aus Ihrem Heil- und Kostenplan, Ergebnis sofort. »
   - Raccourcir le pavé Weber à « Beispiel: Familie Weber. Ihre Zahlen eingeben → Ihr Ergebnis. »

## 7. À garder

- Le gros chiffre **« Sie zahlen selbst 1.228 € »** placé en premier, puis le détail ligne par ligne. Le total se vérifie à la main.
- Un formulaire court (4 champs) avec des choix simples (« 5 bis 9 Jahre »).
- La page de résultat déjà remplie (07) : on arrive et la réponse est là.
- Le comparatif en euros de la page 10 (« Sie sparen 96 € ») : à généraliser.
- Les signaux de confiance discrets : « unabhängig, ohne Verbindung zu Krankenkasse », « Werte 2026, an der Quelle geprüft am 26. November 2026 ».
- Les replis « Details » et « Quellen » fermés par défaut : rien n'est imposé.
- Le menu bien rangé et les questions fréquentes concrètes (« Lohnt sich das Bonusheft bei einer Brücke? »).

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 8/10

*(Clarté : elle comprend dès l'accueil ce que fait le site, mais la page Brücke titre en jargon. Facilité : depuis Google, elle a son chiffre en moins d'une minute, en hésitant sur les Verblendungen ; depuis l'accueil, elle risque le piège du Befund unique. Utilité : la réponse à sa question est là, exacte et vérifiable.)*

Limites du test : tout repose sur les captures. Les pages sont coupées après 6 écrans, donc je n'ai pas vu la suite des pages longues. Je n'ai pas vérifié les montants des Festzuschüsse eux-mêmes, seulement leur cohérence d'un écran à l'autre (2 150 − 921,71 = 1 228).
