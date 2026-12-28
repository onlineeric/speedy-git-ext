---
title: Fetch
description: Neue Commits von Ihren Remotes holen, ohne Ihre eigenen Branches zu ändern.
---

Ein Fetch (Abrufen) lädt herunter, was andere gepusht (hochgeladen) haben, und zeigt es im Graphen. Ihre eigenen Branches (Zweige) und Dateien
ändern sich nicht, deshalb ist er immer gefahrlos.

![Zwei neue Commits auf origin/main und die Schaltfläche Fetch in der Symbolleiste](../../../../assets/manual/fetch/result.png)

## Jetzt einen Fetch ausführen

Klicken Sie in der Symbolleiste auf **Fetch** (Abrufen). Der Pfeil bewegt sich, bis Git fertig ist.

Speedy Git führt `git fetch --all --prune` aus. Das fragt jedes Remote (entfernte Repository) ab und entfernt die Badges von Remote-Branches,
die es dort nicht mehr gibt. Ein lokaler Branch mit demselben Namen bleibt.

## Automatischer Fetch

Speedy Git führt auch still einen Fetch aus, wenn Sie:

- einen Graphen öffnen oder zu ihm zurückkehren,
- zu einem anderen Repository (Projektarchiv) wechseln,
- aus einem anderen Programm in Ihren Editor zurückkehren.

Das geschieht für jedes Repository höchstens einmal pro Minute. Währenddessen bewegt sich der Pfeil der Schaltfläche **Fetch**, und Sie können
nicht darauf klicken. Speedy Git fragt dabei nie nach einem Passwort und zeigt
keine Meldung, wenn der Fetch fehlschlägt. Fehlen neue Commits (gespeicherte
Stände), klicken Sie auf **Fetch**, um den Grund zu sehen.

## Das Ergebnis lesen

Ein Remote-Branch hat eine Wolke auf seinem Badge. Im Bild ist `origin/main` weiter als `main`: Zwei Commits liegen auf dem Remote und noch
nicht in Ihrem Branch.

- Um sie in den Branch zu übernehmen, den Sie ausgecheckt haben (Checkout), führen Sie einen [Pull](/de/manual/pull/) (Holen und Zusammenführen) aus.
- Um einen anderen Branch nach vorn zu bewegen, ohne ihn auszuchecken, verwenden Sie [Fast-forward](/de/manual/fast-forward/) (Vorspulen).

Die Schaltfläche **Fetch** ist deaktiviert, wenn das Repository kein Remote hat. [Fügen Sie zuerst eines hinzu](/de/manual/manage-remotes/).
