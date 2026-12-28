---
title: Symbolleiste
description: Was jede Schaltfläche in der Symbolleiste von Speedy Git tut.
---

Die Symbolleiste ist die Reihe ganz oben in jedem Graphen. Hier wählen Sie, was der Graph zeigt, halten ihn aktuell und
öffnen die Einstellungen und die Hilfe.

![Ein Graph mit der Symbolleiste am oberen Rand](../../../../assets/manual/toolbar/overview.png)

## Auswählen, was angezeigt wird

![Drei Auswahllisten, dann Filter, Search, Compare und Worktrees](../../../../assets/manual/toolbar/views.png)

| Element | Was es tut |
| --- | --- |
| Erste Auswahlliste | [Wählt das Repository](/de/manual/filter-repositories/) (Projektarchiv), wenn der offene Ordner mehrere enthält |
| Zweite Auswahlliste | [Wählt das übergeordnete Repository oder ein Submodul](/de/manual/filter-submodules/) (submodule), wenn es Submodule gibt |
| **All Branches** (alle Branches) | [Beschränkt den Graphen auf die gewählten Branches](/de/manual/filter-branches/) (Zweige) |
| **Filter** (Filter) | Öffnet [einen Bereich](/de/manual/filter-panel/), der nach Autor, Commit-Datum und Nachricht filtert |
| **Search** (Suchen) | Öffnet [einen Bereich](/de/manual/search/), um Commits (gespeicherte Stände), Autoren, Branches und Tags (Markierungen) zu finden |
| **Compare** (Vergleichen) | Öffnet [einen Bereich](/de/manual/compare/), um zwei Commits, Branches oder Tags oder Ihre aktuellen Dateien zu vergleichen |
| **Worktrees** (Arbeitsverzeichnisse) | Listet die [Worktrees](/de/manual/worktree-open/) des Repositorys auf |

Von den vier Bereichen ist immer nur einer offen. Zum Schließen klicken Sie noch einmal auf die Schaltfläche oder drücken
`Esc`. Sind auch die Commit-Details offen, schließt das erste `Esc` diese.

Die Farbe einer Schaltfläche verrät etwas über ihren Bereich:

- **Blau:** Der Bereich ist offen.
- **Gelb:** Der Bereich ist geschlossen, wirkt aber noch. **Filter** ist gelb, wenn ein Branch-, Autoren- oder Datumsfilter
  aktiv ist, **Compare**, wenn Sie etwas zum Vergleichen gewählt haben, und **Worktrees**, wenn dieser Graph einen verknüpften
  Worktree zeigt.

Die genauen Farben stammen aus dem Farbschema Ihres Editors.

## Aktualisieren und navigieren

![Refresh, Fetch, HEAD und New Tab](../../../../assets/manual/toolbar/actions.png)

| Schaltfläche | Was sie tut |
| --- | --- |
| **Refresh** (Aktualisieren) | Liest das Repository neu ein. Das ist selten nötig, weil der Graph Änderungen von selbst folgt. Die Taste `R` tut dasselbe |
| **Fetch** (Abrufen) | [Holt neue Commits](/de/manual/fetch/) von allen Remotes (entfernten Repositorys) und entfernt Remote-Branches, die es dort nicht mehr gibt. Ihre eigenen Branches ändern sich nicht |
| **HEAD** (aktuelle Position) | Springt zu dem Commit, den Sie ausgecheckt haben (Checkout), auch wenn er noch nicht geladen ist |
| **New Tab** (Neuer Tab) | Öffnet [einen weiteren Graphen](/de/manual/graph-tabs/) in einem eigenen Editor-Tab, mit eigenen Filtern und eigener Bildlaufposition |

Speedy Git führt auch im Hintergrund einen Fetch aus, wenn Sie einen Graphen öffnen oder zu ihm zurückkehren, höchstens einmal
pro Minute. Solange ein Fetch läuft, bewegt sich der Pfeil in der Schaltfläche **Fetch**, und sie ist deaktiviert. Sie ist auch
deaktiviert, wenn das Repository kein Remote hat.

## Einstellungen und Hilfe

![Die Anzahl der geladenen Commits, dann View, Remote, Settings, News, Manuals und Help](../../../../assets/manual/toolbar/options.png)

| Element | Was es tut |
| --- | --- |
| **1000 loaded** (1000 geladen) | Wie viele Commits geladen sind. Beim Herunterscrollen werden weitere geladen |
| **View** (Ansicht) | Öffnet die [Ansichtseinstellungen](/de/manual/view-settings/): Spalten und ihre Reihenfolge, Bilder der Autoren, automatische Links und das Zeitlimit für Git-Befehle |
| **Remote** (entferntes Repository) | [Fügt Remotes hinzu, bearbeitet und entfernt sie](/de/manual/manage-remotes/) |
| **Settings** (Einstellungen) | Öffnet den [Abschnitt Speedy Git](/de/manual/all-settings/) in den Einstellungen Ihres Editors |
| **News** (Neuigkeiten) | Zeigt die [Versionshinweise](/de/manual/help-and-news/#versionshinweise-lesen) jeder Version |
| **Manuals** (Handbuch) | Öffnet die englische Fassung dieses Handbuchs im Browser |
| **Help** (Hilfe) | [Erklärt die Badges](/de/manual/help-and-news/) im Graphen und verlinkt auf diese Website und den Support |

## Beschriftungen ausblenden

Um Platz zu sparen, klicken Sie mit der rechten Maustaste auf eine beliebige Schaltfläche der Symbolleiste, und wählen Sie
**Hide Labels** (Beschriftungen ausblenden). Das blendet den Text unter allen Schaltflächen aus. Mit **Show Labels**
(Beschriftungen einblenden) holen Sie ihn zurück.

![Das Kontextmenü einer Schaltfläche der Symbolleiste](../../../../assets/manual/toolbar/labels-menu.png)

Um die Schaltfläche **Remote** auszublenden, klicken Sie mit der rechten Maustaste auf eine Schaltfläche der rechten Gruppe,
zum Beispiel **View** oder **Help**, und wählen Sie **Hide Remote Button** (Schaltfläche Remote ausblenden).

## In einem schmalen Fenster

Reicht der Platz nicht, wandern Schaltflächen in Menüs namens **More** (Mehr), dargestellt als drei Punkte. Die rechte Gruppe
wandert zuerst. **Refresh**, **Fetch** und **HEAD** bleiben am längsten sichtbar.

![Ein schmaler Graph mit geöffnetem Menü More](../../../../assets/manual/toolbar/narrow.png)
