#!/bin/bash
# Passage unique (correctif D, 2026-11-27) : statique si code changé, puis sous le verrou contrôles navigateur + captures.
# $1 = dossier du tour. Choix ≤ 5 options = boutons : `cliquer=fieldset:has-text("…") [data-choix="X"]`.
S=/Users/mottalib/Documents/GitHub/a-publier/Mottalib-10M/eigenanteilrechner.de
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique $S auto $S/reports/$1/captures \
  --langue=de-DE --site=eigenanteilrechner.de \
  /de/ /de/zahnkrone-kosten/ /de/zahnersatz-haertefall/ /de/kuenstliche-befruchtung-kosten/ /de/zahnspange-kosten/ \
  --neuf '/de/zahnbruecke-kosten/|choisir=#zahnbruecke-kosten-zahnbruecke-kosten-fehlend=1|taper=#zahnbruecke-kosten-zahnbruecke-kosten-verbl=2|cliquer=fieldset:has-text("Bonusheft") [data-choix="1"]|taper=#zahnbruecke-kosten-zahnbruecke-kosten-rechnung=2150' \
  --neuf '/de/zahnkrone-kosten/|cliquer=fieldset:has-text("sichtbaren") [data-choix="1"]|cliquer=fieldset:has-text("Bonusheft") [data-choix="0"]|taper=#zahnkrone-kosten-zahnkrone-kosten-rechnung=750' \
  --neuf '/de/zahnersatz-haertefall/|taper=#zahnersatz-haertefall-zahnersatz-haertefall-einkommen=1450|taper=#zahnersatz-haertefall-zahnersatz-haertefall-ang=0|cliquer=fieldset:has-text("Bürgergeld") [data-choix="1"]|choisir=#zahnersatz-haertefall-zahnersatz-haertefall-befund=15|cliquer=fieldset:has-text("Bonusheft") [data-choix="0"]|taper=#zahnersatz-haertefall-zahnersatz-haertefall-rechnung=1100' \
  '/de/vollprothese-ohne-bonusheft/|taper=#vollprothese-ohne-bonusheft-vollprothese-ohne-bonusheft-rechnung=1100' > $S/reports/logs/$1-passage.log 2>&1; echo "exit=$?" >> $S/reports/logs/$1-passage.log
