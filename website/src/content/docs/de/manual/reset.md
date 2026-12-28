---
title: Reset
description: Den aktuellen Branch auf einen früheren Commit zurücksetzen.
---

Ein Reset (Zurücksetzen) versetzt Ihren Branch (Zweig) auf einen anderen Commit (gespeicherten Stand). Die Commits danach gehören nicht mehr
zum Branch. Verwenden Sie ihn, um Ihre letzten Commits rückgängig zu machen oder von einem bekannten Punkt aus neu zu beginnen.

![Die drei Arten von Reset](../../../../assets/manual/reset/menu.png)

1. Klicken Sie mit der rechten Maustaste auf den Commit, auf dem der Branch stehen soll.
2. Zeigen Sie auf **Reset Current Branch to Here** (aktuellen Branch hierher zurücksetzen), und wählen Sie, was mit Ihren Änderungen
   geschieht.

| Auswahl | Commits nach diesem | Ihre Dateien |
| --- | --- | --- |
| **Soft (keep staged)** (gestagt behalten) | Verlassen den Branch | Ändern sich nicht. Die zurückgenommene Arbeit ist gestagt (vorgemerkt), bereit zum erneuten Committen |
| **Mixed (keep unstaged)** (nicht gestagt behalten) | Verlassen den Branch | Ändern sich nicht. Nichts ist gestagt |
| **Hard (discard all)** (alles verwerfen) | Verlassen den Branch | Kehren zu diesem Commit zurück. Nicht committete Änderungen gehen verloren |

**Soft** und **Mixed** starten sofort, außer der Branch liegt auch auf einem Remote (entfernten Repository). Dann erinnert Speedy Git Sie
zuerst daran, dass Sie danach einen Force-Push ausführen müssen (das Hochladen erzwingen). **Hard** fragt immer nach.

![Die Frage vor einem Hard Reset](../../../../assets/manual/reset/hard.png)

:::danger
**Hard** wirft jede gestagte und nicht gestagte Änderung in den Dateien weg, die Git verfolgt. Nichts kann sie zurückholen. Legen Sie sie
zuerst in einen [Stash](/de/manual/stashes/) (beiseitegelegte Änderungen), wenn Sie nicht sicher sind.
:::

Hat sich der Branch bewegt, während die Frage offen war, setzt Speedy Git ihn nicht zurück und sagt es Ihnen.

## Einen Commit zurückholen

Commits, die einen Branch verlassen, werden nicht sofort gelöscht. Git behält sie einige Wochen, und Sie finden sie in einem Terminal mit
`git reflog`. Kopieren Sie den Hash (Prüfsumme), und führen Sie `git branch rescue <Hash>` aus, um dem Commit wieder einen Branch zu geben.

Haben andere die Commits schon, verwenden Sie stattdessen [Revert](/de/manual/revert/) (Rückgängigmachen).
