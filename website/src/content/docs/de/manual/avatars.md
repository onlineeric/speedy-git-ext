---
title: Avatare
description: Woher die Bilder der Autoren kommen und wie Sie mehr davon erhalten.
---

Speedy Git zeigt neben jedem Autor ein kleines Bild. Findet es keines, zeigt es die Initialen des Autors auf einer Farbfläche.

## Woher die Bilder kommen

1. **GitHub**, wenn das Repository (Projektarchiv) ein Remote (entferntes Repository) namens `origin` auf github.com hat. Speedy Git fragt
   GitHub, welches Konto einen der Commits (gespeicherten Stände) des Autors erstellt hat. Der Commit muss deshalb gepusht (hochgeladen) sein.
2. **Gravatar**, für Autoren ohne GitHub-Bild, auch solange Speedy Git noch auf GitHub wartet. Speedy Git sendet einen Hash (Prüfsumme) der
   E-Mail-Adresse, nicht die Adresse selbst.

Die Bilder erscheinen nach und nach, etwa eines pro Sekunde, damit das Laden des Graphen nie auf sie wartet. Speedy Git bewahrt die Antworten auf
und verwendet sie in allen Ihren Repositorys.

Die [Datenschutzseite](/de/privacy/) führt auf, was an wen gesendet wird.

## Bei GitHub anmelden

Sie müssen sich nicht anmelden. Ohne Anmeldung beantwortet GitHub aber nur 60 Anfragen pro Stunde, die sich alle in Ihrem Netzwerk teilen. Wenn Sie
viele Initialen oder die Meldung **GitHub lookup limit reached** (GitHub-Anfragelimit erreicht) sehen, hilft eine Anmeldung: Sie hebt das Limit
auf 5.000 pro Stunde an, nur für Sie.

1. Klicken Sie in der Symbolleiste auf **View** (Ansicht) oder auf das Zahnrad in der Kopfzeile der Spalte **Author** (Autor).
2. Klicken Sie unter **Avatars** (Avatare) auf **Allow avatar lookup** (Avatar-Suche erlauben).
3. Ihr Browser öffnet GitHub. Erlauben Sie den Zugriff, und kehren Sie in Ihren Editor zurück.

GitHub fragt nach Zugriff auf private Repositorys, weil dieselbe Anfrage auch dort funktionieren muss. Speedy Git verwendet die Anmeldung nur, um
Bilder von Autoren zu finden.

Um das zu beenden, klicken Sie an derselben Stelle auf **Remove token** (Token entfernen). Um die Erlaubnis ganz zurückzunehmen, verwenden Sie das
Menü **Accounts** (Konten) Ihres Editors.

## Bilder aktuell halten

| Einstellung | Was sie tut |
| --- | --- |
| **Refresh avatars every** … **days** (Avatare alle … Tage aktualisieren) | Wie lange eine Antwort aufbewahrt wird, bevor Speedy Git erneut fragt. Standard sind 30 Tage |
| **Clear all cached avatars** (alle gespeicherten Avatare löschen) | Vergisst alle Bilder und sucht sie neu |

## Avatare ausschalten

Schalten Sie `speedyGit.avatars.enabled` in [den Einstellungen](/de/manual/all-settings/) aus. Der Graph zeigt dann nur Namen, und Speedy Git
fragt weder GitHub noch Gravatar.
