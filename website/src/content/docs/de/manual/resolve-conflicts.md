---
title: Konflikte lösen
description: Einen angehaltenen Merge, Rebase, Cherry-Pick oder Revert abschließen oder abbrechen.
---

Ein Konflikt entsteht, wenn zwei Commits (gespeicherte Stände) dieselben Zeilen ändern und Git nicht wählen kann. Git hält dann mittendrin an
und wartet auf Sie. Sie können die Dateien korrigieren und fortfahren oder dorthin zurückkehren, wo Sie waren.

![Ein angehaltener Rebase mit der Konfliktdatei im Detailbereich](../../../../assets/manual/resolve-conflicts/rebase.png)

## Die Dateien korrigieren

1. Öffnen Sie in VS Code die Ansicht **Source Control** (Quellcodeverwaltung). Die Dateien mit Konflikten stehen unter **Merge Changes**
   (Änderungen zusammenführen).
2. Öffnen Sie jede Datei, und wählen Sie, was bleiben soll. VS Code kennzeichnet beide Versionen und zeigt Schaltflächen, um eine oder beide zu
   übernehmen.
3. Speichern Sie die Datei, und stagen Sie sie (vormerken) in der Ansicht **Source Control** mit **+**. Damit teilen Sie Git mit, dass der
   Konflikt gelöst ist.
4. Fahren Sie fort, wie unten beschrieben.

Während eines Merges (Zusammenführung), Rebases (auf neue Basis setzen) oder Cherry-Picks (einzelne Commits übernehmen) stehen die Dateien auch in
der Liste, wenn Sie im Graphen auf **Uncommitted Changes** (nicht committete Änderungen) klicken. Die Zeile fehlt, wenn Sie außer den Konflikten
keine Änderungen haben. Während eines Rebases nennt auch die gelbe Leiste die Dateien.

## Fortsetzen oder abbrechen

| Was angehalten hat | Fortsetzen | Zurück zum vorherigen Stand |
| --- | --- | --- |
| [Rebase](/de/manual/rebase/), [interaktiver Rebase](/de/manual/interactive-rebase/) oder [Drop](/de/manual/drop/) (Entfernen) | **Continue Rebase** (Rebase fortsetzen) in der gelben Leiste | **Abort** (Abbrechen) in der gelben Leiste |
| [Cherry-Pick](/de/manual/cherry-pick/) | **Continue Cherry-Pick** (Cherry-Pick fortsetzen) in der gelben Leiste | **Abort** in der gelben Leiste |
| [Merge](/de/manual/merge/) oder [Pull](/de/manual/pull/) (Holen und Zusammenführen) | Rechtsklick auf einen beliebigen Commit, dann **Continue Merge** (Merge fortsetzen) | Rechtsklick auf einen beliebigen Commit, dann **Abort Merge** (Merge abbrechen) |
| [Revert](/de/manual/revert/) (Rückgängigmachen) | Rechtsklick auf einen beliebigen Commit, dann **Continue Revert** (Revert fortsetzen) | Rechtsklick auf einen beliebigen Commit, dann **Abort Revert** (Revert abbrechen) |

![Continue Merge und Abort Merge im Kontextmenü eines Commits](../../../../assets/manual/resolve-conflicts/merge.png)

Ein Rebase oder ein Cherry-Pick mehrerer Commits kann mehr als einmal anhalten. Korrigieren Sie jedes Mal die Dateien, und fahren Sie fort.

Ein Rebase hält auch an, wenn ein Commit nichts mehr zu ändern hat. Die gelbe Leiste sagt dann, dass der Commit leer geworden ist. Klicken Sie auf
**Continue Rebase**, um ihn auszulassen.

Nach einem Merge mit **--squash** oder einem Cherry-Pick mit **Stage changes only** (Änderungen nur stagen) fehlen die Befehle oben oder
funktionieren nicht. Korrigieren Sie die Dateien, stagen Sie sie, und committen Sie in der Ansicht **Source Control**.

## Warum andere Befehle grau sind

Solange etwas wartet, deaktiviert Speedy Git Befehle, die ein Durcheinander anrichten könnten, etwa einen weiteren Merge oder Rebase. Setzen
Sie den laufenden Vorgang zuerst fort, oder brechen Sie ihn ab.
