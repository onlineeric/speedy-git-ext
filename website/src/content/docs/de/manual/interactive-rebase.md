---
title: Interaktiver Rebase
description: Commits umordnen, vereinen, umformulieren oder entfernen, bevor Sie sie mit anderen teilen.
---

Mit einem interaktiven Rebase (auf neue Basis setzen) räumen Sie eine Reihe von Commits (gespeicherten Ständen) in einem Durchgang auf.

![Der erste Schritt, mit einem Fixup-Commit schon am richtigen Platz](../../../../assets/manual/interactive-rebase/edit.png)

## Starten

1. [Committen](/de/manual/uncommitted-changes/) oder [stashen](/de/manual/stashes/) (beiseitelegen) Sie Ihre Änderungen. Git kann keinen
   Rebase ausführen, solange Dateien geändert sind.
2. Klicken Sie mit der rechten Maustaste auf den Commit **vor** dem ersten, den Sie ändern möchten, und wählen Sie **Interactive Rebase onto This
   Commit** (interaktiver Rebase auf diesen Commit).

Der angeklickte Commit ändert sich nicht. Die Liste zeigt die Commits danach, mit dem **ältesten ganz oben**.

:::caution
Klicken Sie auf einen Commit Ihres **aktuellen Branches** (Zweigs), ohne Merge (Zusammenführung) zwischen ihm und dem Ende des Branches. Enthält
die Liste einen Merge, hält Git dort an, und Sie können nur noch abbrechen. Um Ihre Commits auf einen anderen Branch zu versetzen, verwenden Sie
[Rebase](/de/manual/rebase/).
:::

## 1. Configure (Konfigurieren)

Ziehen Sie am Griff links, um einen Commit zu verschieben, und wählen Sie für jeden eine Aktion:

| Aktion | Was sie tut |
| --- | --- |
| **pick** (übernehmen) | Behält den Commit |
| **reword** (umformulieren) | Behält den Commit mit einer neuen Nachricht. Geben Sie sie in das Feld ein, das erscheint |
| **squash** (vereinen) | Vereint ihn mit dem Commit darüber und vereint auch die Nachrichten |
| **fixup** (korrigieren) | Vereint ihn mit dem Commit darüber und wirft seine Nachricht weg |
| **drop** (entfernen) | Entfernt den Commit und seine Änderungen |

Der erste Commit kann nicht **squash** oder **fixup** sein, weil nichts darüber steht. Eine blaue Linie verbindet die Commits, die zu einem
werden. Beim Ziehen bewegen sie sich gemeinsam.

Enthält die Liste [Fixup-Commits](/de/manual/fixup/), ist **Autosquash fixup/squash/amend commits** (Fixup-, Squash- und Amend-Commits
automatisch vereinen) aktiviert, und sie stehen schon unter den Commits, die sie korrigieren. Deaktivieren Sie das Kästchen, um sie selbst zu
platzieren. Eine Warnung sagt Ihnen, wenn ein Fixup-Commit nicht vereint werden kann, weil der Commit, den er korrigiert, nicht in der Liste
steht. Beginnen Sie dann noch einmal bei einem früheren Commit.

## 2. Squash Messages (Nachrichten vereinen)

![Die Nachricht des vereinten Commits bearbeiten](../../../../assets/manual/interactive-rebase/messages.png)

Haben Sie **squash** gewählt, bearbeiten Sie die Nachricht jedes vereinten Commits. Sonst wird dieser Schritt übersprungen.

## 3. Confirm (Bestätigen)

![Die Liste, die Git abarbeiten wird](../../../../assets/manual/interactive-rebase/confirm.png)

Prüfen Sie die Liste, und klicken Sie auf **Start Rebase** (Rebase starten). **Back** (Zurück) führt zu den früheren Schritten.

:::caution
Das schreibt die Historie um. Haben Sie diese Commits schon gepusht (hochgeladen), müssen Sie danach einen Force-Push ausführen (das Hochladen
erzwingen). Tun Sie das nicht auf einem Branch, an dem andere arbeiten.
:::

Passt ein Commit nicht an seinen neuen Platz, hält Git an, und Sie müssen [die Konflikte lösen](/de/manual/resolve-conflicts/). Sie können auch
abbrechen, und der Branch ist wie vorher. Nach einem Fehler hilft [Einen Commit zurückholen](/de/manual/reset/#einen-commit-zurückholen).
