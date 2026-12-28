---
title: Kontextmenüs
description: Alle Befehle in den Kontextmenüs von Speedy Git.
---

Klicken Sie im Graphen mit der rechten Maustaste auf etwas, um zu sehen, was Sie damit tun können. Diese Seite führt alle Menüs
auf, damit Sie einen Befehl auch dann finden, wenn Sie nicht wissen, wo er steht.

![Das Kontextmenü eines Commits](../../../../assets/manual/right-click-menus/commit.png)

Ein Menü zeigt nur die Befehle, die für das angeklickte Element sinnvoll sind. **Amend Last Commit...** (letzten Commit ändern) erscheint zum Beispiel
nur bei dem Commit (gespeicherten Stand), den Sie ausgecheckt haben (Checkout). Ein grauer Befehl ist gerade nicht verfügbar,
etwa weil ein Rebase (Umsetzen auf eine neue Basis) läuft. Rote Befehle können etwas entfernen.

## Commit

Klicken Sie mit der rechten Maustaste auf die Zeile eines Commits, neben seine Badges.

| Befehl | Was er tut |
| --- | --- |
| [**Checkout this commit**](/de/manual/checkout/) (diesen Commit auschecken) | Wechselt Ihre Dateien zu diesem Commit, ohne einen Branch (Zweig) |
| [**Amend Last Commit...**](/de/manual/amend/) (letzten Commit ändern) | Ändert den letzten Commit |
| [**Cherry-Pick Commit**](/de/manual/cherry-pick/) (Commit übernehmen) oder **Cherry-Pick Selected Commits** (ausgewählte Commits übernehmen) | Kopiert den Commit auf den aktuellen Branch. Sind mehrere Commits ausgewählt, kopiert er alle |
| [**Merge into Current Branch**](/de/manual/merge/) (in aktuellen Branch mergen) | Übernimmt diesen Commit und alles davor in Ihren Branch (Merge, Zusammenführung) |
| [**Create Fixup Commit...**](/de/manual/fixup/) (Fixup-Commit erstellen) | Erstellt einen Commit, der später mit diesem vereint wird |
| [**Rebase Current Branch onto This Commit**](/de/manual/rebase/) (aktuellen Branch auf diesen Commit rebasen) | Versetzt Ihren Branch, sodass er hier beginnt |
| [**Interactive Rebase onto This Commit**](/de/manual/interactive-rebase/) (interaktiver Rebase auf diesen Commit) | Lässt Sie die Commits nach diesem umordnen, vereinen, entfernen oder ihre Nachrichten umformulieren |
| [**Revert Commit**](/de/manual/revert/) (Commit rückgängig machen) | Erstellt einen neuen Commit, der diesen rückgängig macht |
| [**Drop Commit**](/de/manual/drop/) (Commit entfernen) | Entfernt den Commit aus dem aktuellen Branch |
| [**Reset Current Branch to Here**](/de/manual/reset/) (aktuellen Branch hierher zurücksetzen) | Versetzt den aktuellen Branch auf diesen Commit. Zur Wahl stehen **Soft**, **Mixed** und **Hard** |
| [**Set as Compare Base**](/de/manual/compare/) (als Vergleichsbasis festlegen) und **Compare with Base** (mit Basis vergleichen) | Vergleichen diesen Commit mit einem anderen |
| [**Compare these commits**](/de/manual/compare/) (diese Commits vergleichen) | Vergleicht den ältesten mit dem neuesten der ausgewählten Commits |
| [**Create Branch Here...**](/de/manual/branches/) (Branch hier erstellen) und [**Create Tag Here...**](/de/manual/tags/) (Tag hier erstellen) | Erstellen einen Branch oder ein Tag (Markierung) auf diesem Commit |
| [**Create worktree…**](/de/manual/worktree-create/) (Worktree erstellen) | Öffnet diesen Commit in einem eigenen Ordner |
| [**Copy**](/de/manual/copy/) (Kopieren) | Kopiert den vollständigen Hash (Prüfsumme), den kurzen Hash oder die Nachricht des Commits |

Wartet ein Merge oder ein Revert auf Sie, enthält das Menü dafür auch **Continue** (Fortsetzen) und **Abort** (Abbrechen).
Siehe [Konflikte lösen](/de/manual/resolve-conflicts/).

:::danger
**Reset Current Branch to Here** mit **Hard (discard all)** (alles verwerfen) wirft Ihre nicht committeten Änderungen weg.
Speedy Git fragt vorher nach.
:::

## Branch

Klicken Sie mit der rechten Maustaste auf das Badge eines Branches. Die erste Gruppe betrifft den Branch. Darunter stehen die
Befehle für den Commit, an dem das Badge hängt.

![Das Kontextmenü eines Branches](../../../../assets/manual/right-click-menus/branch.png)

| Befehl | Was er tut |
| --- | --- |
| [**Checkout**](/de/manual/checkout/) (Auschecken) und der Name des Branches | Wechselt zu dem Branch |
| [**Merge into Current Branch**](/de/manual/merge/) | Mergt den Branch in den Branch, auf dem Sie gerade sind |
| [**Rebase Current Branch onto This**](/de/manual/rebase/) (aktuellen Branch hierauf rebasen) | Versetzt Ihren Branch, sodass er am Ende dieses Branches beginnt |
| [**Rename Branch...**](/de/manual/branches/) (Branch umbenennen) | Benennt einen lokalen Branch um |
| **Add branch to filter** (Branch zum Filter hinzufügen) oder **Remove branch from filter** (Branch aus dem Filter entfernen) | Zeigt nur die gewählten Branches. Siehe [Branches filtern](/de/manual/filter-branches/) |
| [**Delete Branch**](/de/manual/branches/) (Branch löschen) oder **Delete Remote Branch** (Remote-Branch löschen) | Löscht den Branch auf Ihrem Computer oder auf dem Remote (entfernten Repository) |
| [**Push Branch**](/de/manual/push/) (Branch hochladen) und [**Pull Branch**](/de/manual/pull/) (Branch holen) | Senden Commits an das Remote oder holen sie für den aktuellen Branch |
| [**Fast-forward Local Branch from Remote**](/de/manual/fast-forward/) (lokalen Branch vom Remote vorspulen) | Aktualisiert einen lokalen Branch, ohne ihn auszuchecken |
| [**Create worktree…**](/de/manual/worktree-create/) | Öffnet den Branch in einem eigenen Ordner |
| [**Open Worktree in New Window**](/de/manual/worktree-open/) (Worktree in neuem Fenster öffnen) und [**Remove Worktree…**](/de/manual/worktree-remove/) (Worktree entfernen) | Für einen Branch, der schon in einem Worktree (Arbeitsverzeichnis) ausgecheckt ist |
| [**Set as Compare Base**](/de/manual/compare/) und **Compare with Base** | Vergleichen diesen Branch mit einem anderen Branch, Tag oder Commit |
| [**Copy**](/de/manual/copy/) | Kopiert den Namen des Branches oder den Hash oder die Nachricht seines Commits |

## Tag

![Das Kontextmenü eines Tags](../../../../assets/manual/right-click-menus/tag.png)

Das Menü eines Tags enthält [**Merge into Current Branch**](/de/manual/merge/), [**Push Tag**](/de/manual/tags/) (Tag hochladen),
[**Delete Tag**](/de/manual/tags/) (Tag löschen), [**Create worktree…**](/de/manual/worktree-create/), die beiden
Vergleichsbefehle und [**Copy Tag Name**](/de/manual/copy/) (Tag-Namen kopieren), dazu dieselben Befehle für den Commit wie bei
einem Branch.

## Stash

![Das Kontextmenü eines Stashes](../../../../assets/manual/right-click-menus/stash.png)

| Befehl | Was er tut |
| --- | --- |
| [**Apply Stash**](/de/manual/stashes/) (Stash anwenden) | Holt die Änderungen zurück und behält den Stash (beiseitegelegte Änderungen) |
| [**Pop Stash**](/de/manual/stashes/) (Stash anwenden und entfernen) | Holt die Änderungen zurück und entfernt den Stash |
| [**Drop Stash**](/de/manual/stashes/) (Stash löschen) | Löscht den Stash, ohne ihn zu verwenden |
| [**Copy Commit Hash**](/de/manual/copy/) (Commit-Hash kopieren) | Kopiert den Hash des Stashes |

## Nicht committete Änderungen

![Das Kontextmenü der Zeile Uncommitted Changes](../../../../assets/manual/right-click-menus/uncommitted.png)

| Befehl | Was er tut |
| --- | --- |
| [**Stage All Changes**](/de/manual/uncommitted-changes/) (alle Änderungen stagen) und [**Unstage All Changes**](/de/manual/uncommitted-changes/) (alle Änderungen unstagen) | Merken alles oder nichts für den nächsten Commit vor |
| [**Select files for...**](/de/manual/select-files/) (Dateien auswählen für …) | Stagt (merkt vor), unstagt, stasht oder verwirft nur die Dateien, die Sie auswählen |
| [**Stash Everything…**](/de/manual/stashes/) (alles stashen) | Legt alle Änderungen für später beiseite |
| [**Discard All Unstaged Changes**](/de/manual/uncommitted-changes/) (alle nicht gestagten Änderungen verwerfen) | Wirft jede Änderung weg, die nicht gestagt ist |
| [**Set as Compare Base**](/de/manual/compare/) und **Compare with Base** | Vergleichen Ihre Dateien mit einem Commit, Branch oder Tag |
| **Refresh** (Aktualisieren) | Liest das Repository (Projektarchiv) neu ein |

## Worktree

Ein Worktree, in dem statt eines Branches ein Commit ausgecheckt ist, hat ein eigenes Badge. Dessen Menü enthält
[**Open Worktree in New Window**](/de/manual/worktree-open/) und [**Remove Worktree…**](/de/manual/worktree-remove/).

## Autoren, Datumsangaben und die Symbolleiste

| Rechtsklick auf | Befehle |
| --- | --- |
| Einen Namen in der Spalte **Author** (Autor) | **Add Author to filter** (Autor zum Filter hinzufügen) oder **Remove Author from filter** (Autor aus dem Filter entfernen) |
| Ein Datum in der Spalte **Commit Date** (Commit-Datum) | **Filter from this date** (ab diesem Datum filtern) und **Filter to this date** (bis zu diesem Datum filtern). Diese Spalte ist ausgeblendet, bis Sie sie unter **View** (Ansicht) einschalten |
| Eine Schaltfläche der Symbolleiste | **Hide Labels** (Beschriftungen ausblenden) oder **Show Labels** (Beschriftungen einblenden), in der rechten Gruppe auch **Hide Remote Button** (Schaltfläche Remote ausblenden) oder **Show Remote Button** (Schaltfläche Remote einblenden) |

Mehr zu den Filtern steht unter [Filterbereich](/de/manual/filter-panel/), mehr zu den Beschriftungen unter
[Symbolleiste](/de/manual/toolbar/#beschriftungen-ausblenden).
