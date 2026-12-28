---
title: Mehrere Graph-Tabs
description: Mehrere Graphen öffnen, jeden mit eigenem Repository, eigenen Filtern und eigener Position.
---

Sie können beliebig viele Graphen öffnen, jeden in einem eigenen Editor-Tab. So behalten Sie zwei Repositorys (Projektarchive)
im Blick oder betrachten ein Repository auf zwei Arten.

![Zwei Graph-Tabs, einer für jedes Repository](../../../../assets/manual/graph-tabs/tabs.png)

## Einen weiteren Graphen öffnen

Klicken Sie in der Symbolleiste auf **New Tab** (Neuer Tab), oder führen Sie in der Command Palette (Befehlspalette)
**Speedy Git: Open New Graph Tab** (neuen Graph-Tab öffnen) aus. Der neue Graph zeigt dasselbe Repository, ohne die Filter und
die Suche des ersten. Zeigt der erste ein Submodul (submodule), beginnt der neue bei dessen übergeordnetem Repository. Möchten
Sie ein anderes Repository, wählen Sie es in der [ersten Auswahlliste](/de/manual/filter-repositories/).

Jeder Tab trägt den Namen des Repositorys oder Submoduls, das er zeigt.

## Zwei Graphen nebeneinander sehen

Teilen Sie den Editor wie bei einer Datei: Klicken Sie oben rechts am Tab auf das Symbol zum Teilen, oder drücken Sie `Ctrl+\`
(`Cmd+\` auf dem Mac). Neben dem ersten öffnet sich ein neuer Graph. Sie können einen Graph-Tab auch an den Rand des Fensters
ziehen.

![Zwei Graphen nebeneinander](../../../../assets/manual/graph-tabs/side-by-side.png)

## Was jeder Tab für sich behält

| Für jeden Tab getrennt | In jedem Tab gleich |
| --- | --- |
| Repository und Submodul | Die Einstellungen, etwa Farben und Datumsformat |
| Filter für Branches (Zweige), Autoren, Datum und Nachricht | Die Bilder der Autoren |
| Suche und Vergleich | Das Repository selbst |
| Ausgewählter Commit (gespeicherter Stand) und Bildlaufposition | |

Alle Tabs desselben Repositorys folgen seinen Änderungen. Wenn Sie in einem committen oder einen Fetch (Abrufen) ausführen,
aktualisieren sich auch die anderen. Ein Tab im Hintergrund holt das nach, sobald Sie zu ihm zurückkehren.

Während ein in einem Tab gestarteter Git-Vorgang läuft, zeigen andere Tabs desselben Ordners einen kurzen Hinweis neben der
Anzahl der geladenen Commits. Sie können sie weiter verwenden.

## Zu einem Graphen zurückkehren

`Ctrl+Shift+G` und die Schaltfläche **Speedy Git** in der Statusleiste führen zu dem Graphen, den Sie zuletzt verwendet haben. Ist
einer offen, öffnen sie keinen weiteren und ändern nicht, was er zeigt.
