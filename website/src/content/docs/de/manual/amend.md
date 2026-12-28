---
title: Den letzten Commit ändern
description: Die Nachricht des letzten Commits korrigieren oder vergessene Dateien hinzufügen.
---

Verwenden Sie Amend (letzten Commit ändern) gleich nach einem Commit (gespeicherten Stand), wenn Ihnen ein Tippfehler in der Nachricht oder
eine fehlende Datei auffällt.

![Der Dialog Amend Last Commit](../../../../assets/manual/amend/dialog.png)

1. Um Änderungen hinzuzufügen, [stagen](/de/manual/uncommitted-changes/) (vormerken) Sie zuerst die Dateien.
2. Klicken Sie mit der rechten Maustaste auf den Commit, den Sie ausgecheckt haben (Checkout), und wählen Sie **Amend Last Commit...**
   (letzten Commit ändern).
3. Bearbeiten Sie die Nachricht.
4. Aktivieren Sie **Include 1 staged file in this commit** (1 gestagte Datei in diesen Commit aufnehmen), wenn Sie Ihre gestagten Dateien
   hinzufügen möchten. Sonst bleiben sie gestagt.
5. Klicken Sie auf **Amend Commit** (Commit ändern).

Nur der letzte Commit lässt sich so ändern. Um einen älteren zu korrigieren, erstellen Sie einen [Fixup-Commit](/de/manual/fixup/), oder
verwenden Sie einen [interaktiven Rebase](/de/manual/interactive-rebase/) (auf neue Basis setzen).

## Wenn der Commit schon auf einem Remote liegt

:::caution
Amend ersetzt den Commit durch einen neuen. Haben Sie ihn schon gepusht (hochgeladen), stimmen Ihr Branch (Zweig) und das Remote (entfernte
Repository) nicht mehr überein, bis Sie einen Force-Push ausführen (das Hochladen erzwingen). Tun Sie das nicht auf einem Branch, den andere
verwenden.
:::

Der Dialog warnt Sie. Aktivieren Sie **Force Push after amended** (nach dem Ändern Push erzwingen), um sofort zu pushen. Das verwendet
`--force-with-lease`, das ablehnt, wenn inzwischen jemand anderes gepusht hat. Ist nicht klar, zu welchem Remote der Branch gehört, bittet Sie
der Dialog, danach [Push](/de/manual/push/) zu verwenden.

## Gut zu wissen

- Ein signierter Commit erhält eine neue Signatur, wenn Sie Commits signieren. Sonst hat der neue Commit keine Signatur.
- Führt Ihr Repository (Projektarchiv) beim Committen Hooks (automatische Skripte) aus, kann das eine Weile dauern. **Cancel wait** (Warten
  abbrechen) beendet das Warten, aber nicht die Hooks.
- Lehnt ein Hook den Commit ab, bleibt der Dialog mit Ihrer Nachricht offen.
