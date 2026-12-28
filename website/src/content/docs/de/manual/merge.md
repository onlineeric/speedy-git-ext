---
title: Merge
description: Die Arbeit eines anderen Branches in den eigenen übernehmen.
---

Ein Merge (Zusammenführung) fügt Ihrem aktuellen Branch (Zweig) alles hinzu, was ein anderer Branch hat und Ihrer nicht.

![Der Dialog Merge Branch](../../../../assets/manual/merge/dialog.png)

1. [Checken Sie den Branch aus](/de/manual/checkout/) (Checkout), der die Änderungen erhalten soll.
2. Klicken Sie mit der rechten Maustaste auf das Badge des anderen Branches, und wählen Sie **Merge into Current Branch** (in aktuellen Branch
   mergen). Sie können auch einen Remote-Branch (Zweig im entfernten Repository), ein Tag (Markierung) oder die Zeile eines einzelnen Commits
   (gespeicherten Stands) mergen.
3. Wählen Sie bei Bedarf Optionen, und klicken Sie auf **Merge** (Zusammenführen).

![Der Graph nach dem Merge von release/1.1 in main](../../../../assets/manual/merge/result.png)

Der neue Commit ganz oben hat zwei Eltern-Commits, und dort treffen sich die Linien beider Branches. Hat Ihr Branch keine eigenen Commits, seit
sich beide getrennt haben, schiebt Git ihn nur nach vorn. Das heißt *Fast-forward* (Vorspulen), und ein neuer Commit ist nicht nötig.

## Optionen

| Option | Was sie tut |
| --- | --- |
| **--squash** | Vereint alle eingehenden Änderungen zu einer gestagten (vorgemerkten) Änderung, ohne Merge-Commit. Committen Sie sie danach selbst |
| **--no-commit** | Mergt, hält aber vor dem Commit an, damit Sie zuerst das Ergebnis ansehen können |
| **--no-ff** | Erstellt immer einen Merge-Commit, auch wenn Git vorspulen könnte |

**--no-commit** schaltet auch **--no-ff** ein. Kombinieren Sie **--squash** mit keiner der beiden, denn Git lehnt das ab.

Nach **--no-commit** committen Sie in der Ansicht **Source Control** (Quellcodeverwaltung) von VS Code. Oder klicken Sie mit der rechten
Maustaste auf einen Commit, und wählen Sie **Continue Merge** (Merge fortsetzen) oder **Abort Merge** (Merge abbrechen).

Haben beide Branches dieselben Zeilen geändert, hält Git an, und Sie müssen [die Konflikte lösen](/de/manual/resolve-conflicts/).

## Merge oder Rebase?

Ein Merge behält die Historie, wie sie entstanden ist, und ist auf gemeinsam genutzten Branches sicher. Ein [Rebase](/de/manual/rebase/) (auf
neue Basis setzen) ergibt eine gerade Linie, schreibt aber Ihre Commits um.
