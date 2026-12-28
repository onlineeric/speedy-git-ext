---
title: Einen Branch vorspulen (Fast-forward)
description: Einen lokalen Branch auf den Stand seines Remote-Branches bringen, ohne ihn auszuchecken.
---

Sie arbeiten auf einem Branch (Zweig), und ein anderer liegt hinter seinem Remote (entfernten Repository) zurück. Ein Fast-forward (Vorspulen)
bewegt diesen anderen Branch zum neuesten Commit (gespeicherten Stand), während Ihr aktueller Branch und Ihre Dateien bleiben, wie sie sind.

![Der Dialog Fast-forward Local Branch from Remote](../../../../assets/manual/fast-forward/dialog.png)

1. Klicken Sie mit der rechten Maustaste auf das Badge des lokalen Branches oder seines Remote-Branches, und wählen Sie **Fast-forward Local
   Branch from Remote** (lokalen Branch vom Remote vorspulen).
2. Klicken Sie auf **Fast-forward** (Vorspulen).

![Der Befehl im Menü von release/1.1](../../../../assets/manual/fast-forward/menu.png)

Speedy Git führt `git fetch origin release/1.1:release/1.1` aus. Das holt die neuesten Commits vom Remote, auch solche, die der Graph noch nicht
zeigt.

![release/1.1 steht jetzt auf demselben Commit wie origin/release/1.1](../../../../assets/manual/fast-forward/after.png)

## Was in anderen Fällen geschieht

| Rechtsklick auf | Was der Befehl tut |
| --- | --- |
| Einen Remote-Branch, den Sie lokal nicht haben | Erstellt den lokalen Branch und verbindet ihn mit dem Remote-Branch, ohne ihn auszuchecken (Checkout) |
| Den Remote-Branch des Branches, den Sie ausgecheckt haben | Führt stattdessen einen [Pull](/de/manual/pull/) (Holen und Zusammenführen) aus, weil sich auch Ihre Dateien ändern müssen. Die Schaltfläche im Dialog heißt **Pull** |
| Einen Branch, der auf demselben Commit steht wie sein Remote-Branch | Der Befehl steht nicht im Menü. Wenn Sie neue Commits erwarten, führen Sie zuerst einen [Fetch](/de/manual/fetch/) (Abrufen) aus |

Ein lokales Badge verwendet das Remote `origin`, wenn es eines gibt. Für ein anderes Remote klicken Sie mit der rechten Maustaste auf das Badge
des Remote-Branches.

## Wenn es fehlschlägt

- **Ihr lokaler Branch hat eigene Commits.** Git lehnt ab, und nichts geht verloren. Checken Sie den Branch aus, und führen Sie dann einen
  [Pull](/de/manual/pull/) oder [Rebase](/de/manual/rebase/) (auf neue Basis setzen) aus.
- **Der Branch ist in einem anderen Worktree (Arbeitsverzeichnis) ausgecheckt.** Git lehnt ab, weil sich dort die Dateien ändern würden. Führen
  Sie den Pull stattdessen in jenem [Worktree](/de/manual/worktree-open/) aus.
- **Der Branch liegt nicht auf dem Remote.** Führen Sie zuerst einen [Push](/de/manual/push/) (Hochladen) aus.
