---
title: Kopieren
description: Hashes, Nachrichten, Namen, Dateipfade und Git-Befehle kopieren.
---

Das meiste, was Sie in Speedy Git sehen, können Sie kopieren, um es in ein Terminal, einen Chat oder einen Pull Request einzufügen.

![Das Untermenü Copy eines Branches](../../../../assets/manual/copy/menu.png)

## Aus dem Kontextmenü

Klicken Sie mit der rechten Maustaste auf einen Commit (gespeicherten Stand), einen Branch (Zweig) oder ein Tag (Markierung), und öffnen
Sie unten im Menü **Copy** (Kopieren).

| Befehl | Was er kopiert |
| --- | --- |
| **Copy Commit Hash** (Commit-Hash kopieren) | Den vollständigen Hash (Prüfsumme), 40 Zeichen |
| **Copy Short Hash** (kurzen Hash kopieren) | Den kurzen Hash, wie er im Graphen steht |
| **Copy Commit Message** (Commit-Nachricht kopieren) | Die erste Zeile der Nachricht |
| **Copy Branch Name** (Branch-Namen kopieren) oder **Copy Tag Name** (Tag-Namen kopieren) | Den Namen. Bei einem Remote-Branch gehört das Remote (entfernte Repository) dazu, etwa `origin/main` |

Ein Stash (beiseitegelegte Änderungen) hat einen einzigen Befehl, **Copy Commit Hash**.

## Aus dem Detailbereich

Klicken Sie auf einen Commit, um seine [Details](/de/manual/commit-details/) zu öffnen.

- Klicken Sie auf den Hash des Commits, eines Eltern- oder eines Kind-Commits, um ihn vollständig zu kopieren.
- Halten Sie die Maus über eine Datei, und klicken Sie auf **Copy relative path** (relativen Pfad kopieren), um zu kopieren, wo die Datei
  im Repository (Projektarchiv) liegt.
- Um den Rest der Nachricht zu kopieren, markieren Sie den Text, und drücken Sie `Ctrl+C` (`Cmd+C` auf dem Mac).

## Der Git-Befehl eines Dialogs

Die meisten Dialoge, die etwas ändern, zeigen eine **Command preview** (Befehlsvorschau). Das ist der Git-Befehl, der mit den von Ihnen
gewählten Optionen ausgeführt wird. Klicken Sie daneben auf **Copy**, um den Befehl selbst auszuführen oder weiterzugeben.

![Die Befehlsvorschau im Dialog Merge Branch](../../../../assets/manual/copy/command.png)
