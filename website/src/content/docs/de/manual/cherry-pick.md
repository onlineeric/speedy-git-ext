---
title: Cherry-Pick
description: Einen oder mehrere Commits auf den Branch kopieren, auf dem Sie sind.
---

Ein Cherry-Pick (einzelne Commits übernehmen) kopiert einen Commit (gespeicherten Stand) aus einem anderen Branch (Zweig), zum Beispiel um
eine Fehlerbehebung in ein Release zu bringen. Der ursprüngliche Commit bleibt, wo er ist, und die Kopie erhält einen eigenen Hash
(Prüfsumme).

![Der Dialog Cherry-Pick](../../../../assets/manual/cherry-pick/dialog.png)

## Einen Commit kopieren

1. Checken Sie den Branch aus (Checkout), der den Commit erhalten soll.
2. Klicken Sie mit der rechten Maustaste auf den Commit, und wählen Sie **Cherry-Pick Commit** (Commit übernehmen).
3. Wählen Sie die Optionen, die Sie brauchen, und klicken Sie auf **Cherry-Pick** (Übernehmen).

| Option | Was sie tut | Git-Option |
| --- | --- | --- |
| **Append source commit reference** (Verweis auf den Quell-Commit anhängen) | Fügt der Nachricht den Hash des ursprünglichen Commits hinzu. Ohne Wirkung, wenn Sie nur stagen (vormerken) | `-x` |
| **Stage changes only (do not commit)** (Änderungen nur stagen, nicht committen) | Stagt die Änderungen, damit Sie sie bearbeiten und selbst committen können | `--no-commit` |

Speedy Git merkt sich beide Optionen, bis Sie den Graphen schließen.

## Mehrere Commits kopieren

1. Halten Sie `Ctrl` (`Cmd` auf dem Mac) gedrückt und klicken Sie auf jeden Commit, oder halten Sie `Shift` gedrückt und klicken Sie, um
   einen Bereich auszuwählen.
2. Klicken Sie mit der rechten Maustaste auf einen davon, und wählen Sie **Cherry-Pick Selected Commits** (ausgewählte Commits übernehmen).

![Zwei ausgewählte Commits und der Befehl, der beide kopiert](../../../../assets/manual/cherry-pick/several.png)

Der älteste Commit wird zuerst kopiert. Enthält die Auswahl einen Merge (Zusammenführung), ist der Befehl grau: Kopieren Sie diesen Merge
für sich allein.

## Einen Merge kopieren

Ein Merge hat zwei oder mehr Eltern-Commits, und Git muss wissen, mit welchem es ihn vergleichen soll. Wählen Sie den Eltern-Commit des
Branches, in den gemergt wurde, meist **Parent 1** (Eltern-Commit 1). Die Kopie enthält dann alles, was der Merge gebracht hat.

![Den Haupt-Eltern-Commit eines Merges wählen](../../../../assets/manual/cherry-pick/merge.png)

Passen die Änderungen nicht zu Ihrem Branch, hält Git an, und Sie müssen [die Konflikte lösen](/de/manual/resolve-conflicts/). Hat Ihr Branch
die Änderungen schon, wird nichts committet, und eine Meldung sagt das. Erscheint danach eine gelbe Leiste, klicken Sie auf **Abort**
(Abbrechen). Das bricht den gesamten Cherry-Pick ab und nimmt auch schon kopierte Commits zurück.
