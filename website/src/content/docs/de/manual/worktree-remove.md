---
title: Einen Worktree entfernen
description: Den Ordner eines Worktrees löschen, wenn Sie damit fertig sind, und auf Wunsch auch seinen Branch.
---

Entfernen Sie einen Worktree (Arbeitsverzeichnis), wenn die Arbeit darin erledigt ist. Die Commits (gespeicherten Stände) auf seinem Branch
(Zweig) bleiben im Repository (Projektarchiv).

![Der Dialog Remove Worktree](../../../../assets/manual/worktree-remove/dialog.png)

1. Klicken Sie in der Symbolleiste auf **Worktrees** (Arbeitsverzeichnisse), dann in der Zeile des Worktrees auf **Remove** (Entfernen). Oder
   klicken Sie im Graphen mit der rechten Maustaste auf sein Badge, und wählen Sie **Remove Worktree…** (Worktree entfernen).
2. Wählen Sie die Optionen, die Sie brauchen.
3. Klicken Sie auf **Remove**.

| Option | Wann Sie sie verwenden |
| --- | --- |
| **Force remove** (Entfernen erzwingen) | Der Worktree enthält nicht committete Änderungen, neue Dateien oder Submodule (submodules). Ohne diese Option lehnt Git ab |
| **Also delete branch** (auch Branch löschen) | Sie brauchen auch den Branch nicht mehr, etwa weil er gemergt (zusammengeführt) ist |
| **Force delete branch** (Löschen des Branches erzwingen) | Der Branch hat Commits, die nicht gemergt sind, und Sie wollen sie aufgeben. Erscheint, wenn Sie **Also delete branch** aktivieren |

:::danger
- Dateien, die Git ignoriert, etwa `.env`, werden mit dem Ordner gelöscht, auch ohne **Force remove**.
- **Force remove** löscht die nicht committeten Änderungen in diesem Ordner.
- Mit **Force delete branch** können Commits verloren gehen.
- Ist der Worktree **detached** (losgelöst), [erstellen Sie zuerst einen Branch](/de/manual/branches/#einen-branch-erstellen) für die Commits,
  die Sie dort erstellt haben. Diese Commits gehören zu keinem Branch und gehen sonst verloren.
:::

Der Dialog führt `git worktree remove <Ordner>` aus, bei **Force remove** mit `--force`, und danach `git branch -d` oder `-D` für den Branch.

![Einen Worktree zusammen mit seinem Branch entfernen](../../../../assets/manual/worktree-remove/with-branch.png)

Wurde der Ordner entfernt, der Branch aber nicht, bleibt der Dialog offen. Aktivieren Sie **Force delete branch**, und klicken Sie auf
**Delete Branch** (Branch löschen), oder klicken Sie auf **Close** (Schließen), um den Branch zu behalten.

Schließen Sie vorher das VS-Code-Fenster, das den Worktree zeigt. Sonst bleibt darin ein Ordner offen, den es nicht mehr gibt.
