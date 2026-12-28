---
title: Einen Commit entfernen
description: Einen einzelnen Commit mitten aus Ihrem Branch entfernen.
---

Drop (Entfernen) nimmt einen Commit (gespeicherten Stand) und seine Änderungen aus dem aktuellen Branch (Zweig) heraus und behält die Commits
danach.

![Der Dialog Drop Commit](../../../../assets/manual/drop/dialog.png)

1. [Committen](/de/manual/uncommitted-changes/) oder [stashen](/de/manual/stashes/) (beiseitelegen) Sie Ihre Änderungen. Git kann keinen
   Commit entfernen, solange Dateien geändert sind.
2. Klicken Sie mit der rechten Maustaste auf den Commit, und wählen Sie **Drop Commit** (Commit entfernen).
3. Klicken Sie zur Bestätigung noch einmal auf **Drop Commit**.

![Drop Commit im Kontextmenü eines Commits](../../../../assets/manual/drop/menu.png)

:::caution
Das schreibt die Historie um: Jeder Commit nach dem entfernten erhält einen neuen Hash (Prüfsumme). Liegt der Commit auf einem Remote
(entfernten Repository), sagt der Dialog das, und Sie müssen danach einen Force-Push ausführen (das Hochladen erzwingen). Verwenden andere den
Branch, ist [Revert](/de/manual/revert/) (Rückgängigmachen) die bessere Wahl.
:::

**Drop Commit** erscheint nur bei Commits, die sich einzeln entfernen lassen: Commits des aktuellen Branches ohne Merge (Zusammenführung)
zwischen ihnen und dem Ende des Branches. Ein Merge selbst oder der allererste Commit des Repositorys (Projektarchivs) lässt sich nicht
entfernen.

Braucht ein späterer Commit die entfernten Änderungen, hält Git an, und Sie müssen [die Konflikte lösen](/de/manual/resolve-conflicts/). Sie
können auch abbrechen, und alles ist wie vorher.

Um mehrere Commits auf einmal zu entfernen, verwenden Sie einen [interaktiven Rebase](/de/manual/interactive-rebase/) (auf neue Basis setzen).
Haben Sie den falschen Commit entfernt, siehe [Einen Commit zurückholen](/de/manual/reset/#einen-commit-zurückholen).
