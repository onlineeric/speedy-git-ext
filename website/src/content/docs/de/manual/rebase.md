---
title: Rebase
description: Ihre Commits versetzen, sodass sie bei einem anderen Branch oder Commit beginnen.
---

Ein Rebase (auf neue Basis setzen) nimmt die Commits (gespeicherten Stände) Ihres aktuellen Branches (Zweigs) und schreibt sie auf der Spitze
eines anderen Branches neu. Die Historie wird zu einer geraden Linie, als hätten Sie Ihre Arbeit heute begonnen.

| Vorher | Nachher |
| --- | --- |
| ![Die drei neuesten Commits von main beginnen bei einem älteren Commit](../../../../assets/manual/rebase/before.png) | ![Dieselben drei Commits folgen auf den Wishlist-Commit](../../../../assets/manual/rebase/after.png) |

1. [Committen](/de/manual/uncommitted-changes/) oder [stashen](/de/manual/stashes/) (beiseitelegen) Sie Ihre Änderungen. Git kann keinen
   Rebase ausführen, solange Dateien geändert sind.
2. Klicken Sie mit der rechten Maustaste auf das Badge des Branches, auf dem Sie aufbauen möchten, und wählen Sie **Rebase Current Branch onto
   This** (aktuellen Branch hierauf rebasen). Bei einem Commit klicken Sie mit der rechten Maustaste auf seine Zeile und wählen **Rebase Current
   Branch onto This Commit** (aktuellen Branch auf diesen Commit rebasen).
3. Wählen Sie bei Bedarf Optionen, und klicken Sie auf **Rebase** (Rebase ausführen).

![Der Dialog Rebase Current Branch](../../../../assets/manual/rebase/dialog.png)

| Option | Was sie tut |
| --- | --- |
| **Ignore Date** (Datum ignorieren) | Gibt den neu geschriebenen Commits die aktuelle Zeit. Sonst behalten sie ihr Autorendatum |
| **Autosquash fixup/squash commits** (Fixup- und Squash-Commits automatisch vereinen) | Vereint [Fixup-Commits](/de/manual/fixup/) mit den Commits, die sie korrigieren. Ist für Sie aktiviert, wenn es welche gibt |

:::caution
Jeder neu geschriebene Commit erhält einen neuen Hash (Prüfsumme). Haben Sie den Branch schon gepusht (hochgeladen), müssen Sie danach einen
Force-Push ausführen (das Hochladen erzwingen). Führen Sie keinen Rebase auf einem Branch aus, an dem andere arbeiten.
:::

Sagt eine Warnung, dass ein Fixup-Commit nicht angewendet wird, gehört der Commit, den er korrigiert, nicht zu den neu geschriebenen. Führen
Sie den Rebase dann auf einen früheren Commit aus.

Merge-Commits (Zusammenführungen) werden ausgelassen: Nur die gewöhnlichen Commits werden neu geschrieben.

Passt ein Commit nicht an seinen neuen Platz, hält Git an, und Sie müssen [die Konflikte lösen](/de/manual/resolve-conflicts/). Sie können auch
abbrechen, und der Branch ist wie vorher.

Hat sich Ihr Branch oder der, auf dem Sie aufbauen, bewegt, während der Dialog offen war, startet Speedy Git den Rebase nicht und sagt es Ihnen.

Um dabei Commits zu ändern, zu vereinen oder zu entfernen, verwenden Sie einen [interaktiven Rebase](/de/manual/interactive-rebase/).
