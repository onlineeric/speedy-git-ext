---
title: Worktrees bereinigen
description: Worktrees aufräumen, deren Ordner nicht mehr existieren.
---

Wenn Sie den Ordner eines Worktrees (Arbeitsverzeichnisses) selbst löschen, merkt sich Git den Worktree weiterhin, und sein Branch (Zweig)
bleibt gesperrt. Das Bereinigen (Prune) entfernt diese übrig gebliebenen Einträge.

![Ein Worktree, dessen Ordner fehlt, als verwaist gekennzeichnet](../../../../assets/manual/worktree-prune/stale.png)

1. Klicken Sie in der Symbolleiste auf **Worktrees** (Arbeitsverzeichnisse). Worktrees ohne Ordner tragen das Kennzeichen **STALE**
   (verwaist).
2. Klicken Sie oben rechts im Bereich auf **Prune** (Bereinigen).
3. Prüfen Sie die Liste der Ordner, und klicken Sie auf **Prune**.

![Der Dialog Prune Worktrees](../../../../assets/manual/worktree-prune/dialog.png)

Das führt `git worktree prune` aus. Es löscht keine Dateien oder Branches, sondern nur die Einträge und zurückgebliebene leere Ordner. Ist
nichts verwaist, sagt der Dialog das. Um nur einen verwaisten Worktree zu entfernen, klicken Sie stattdessen in seiner Zeile auf **Remove**
(Entfernen).

Auch ein Ordner auf einem nicht angeschlossenen Laufwerk gilt als fehlend. Schließen Sie das Laufwerk vor dem Bereinigen an, wenn Sie den
Worktree noch brauchen.

Klicken Sie auf den runden Pfeil neben **Prune**, um die Liste neu einzulesen.
