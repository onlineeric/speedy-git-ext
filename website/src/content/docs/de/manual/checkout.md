---
title: Checkout
description: Zu einem anderen Branch oder Commit wechseln.
---

Ein Checkout (Auschecken) eines Branches (Zweigs) bringt Ihre Dateien auf den Stand dieses Branches, und Ihre nächsten Commits
(gespeicherten Stände) landen dort. Vor dem Badge des Branches, auf dem Sie sind, steht ein Ring.

## Einen Branch auschecken

Doppelklicken Sie auf das Badge des Branches. Oder klicken Sie mit der rechten Maustaste darauf, und wählen Sie **Checkout** (Auschecken)
mit dem Namen des Branches.

![Der Befehl Checkout im Kontextmenü eines Branches](../../../../assets/manual/checkout/menu.png)

Was dann geschieht, hängt davon ab, wo der Branch existiert:

| Der Branch liegt | Doppelklick | **Checkout** im Menü |
| --- | --- | --- |
| Nur auf Ihrem Computer | Wechselt sofort | Wechselt sofort |
| Auf Ihrem Computer und auf einem Remote (entfernten Repository) | Wechselt sofort, ohne Pull (Holen und Zusammenführen) | Fragt, ob ein Pull erfolgen soll |
| Nur auf einem Remote | Erstellt einen lokalen Branch, der ihm folgt, und wechselt dorthin | Dasselbe |

Ein Remote-Badge wie `origin/main` fragt immer, wenn Sie einen lokalen Branch mit demselben Namen haben.

## Pull oder kein Pull

![Der Dialog Checkout Branch](../../../../assets/manual/checkout/pull.png)

| Auswahl | Was sie tut |
| --- | --- |
| **Pull** (mit Pull) | Wechselt und holt dann die neuesten Commits vom Upstream (zugeordneten Remote-Branch) des Branches |
| **No pull** (ohne Pull) | Wechselt nur |

Schlägt der Pull fehl, etwa weil der Branch keinen Upstream hat, sind Sie trotzdem auf dem neuen Branch.

Haben Sie auf ein Remote-Badge geklickt und liegt Ihr lokaler Branch auf einem anderen Commit, sagt der Dialog das. Ein Checkout wechselt
immer zu Ihrem lokalen Branch. Wählen Sie **Pull**, um ihn zu aktualisieren.

## Wenn Ihre Änderungen im Weg sind

Git lehnt den Wechsel ab, wenn er Änderungen überschreiben würde, die Sie nicht committet haben. Speedy Git bietet dann an, sie zuerst zu stashen (beiseitezulegen).

![Der Dialog Stash Changes](../../../../assets/manual/checkout/stash.png)

Klicken Sie auf **Stash & Checkout** (Stashen und auschecken). Ihre Änderungen warten in einem [Stash](/de/manual/stashes/), und Speedy Git holt sie nicht von selbst zurück. Nicht verfolgte Dateien sind nicht dabei: Ist eine davon im
Weg, verschieben Sie sie, oder [stashen Sie sie](/de/manual/stashes/#einen-stash-erstellen) zuerst.

## Wenn der Branch woanders offen ist

Ein Branch kann immer nur in einem [Worktree](/de/manual/worktree-open/) (Arbeitsverzeichnis) ausgecheckt sein. Klicken Sie auf **Open
Worktree** (Worktree öffnen), um in einem eigenen Fenster daran zu arbeiten.

![Der Dialog Branch Already in Use](../../../../assets/manual/checkout/worktree.png)

## Einen Commit auschecken

Klicken Sie mit der rechten Maustaste auf die Zeile eines Commits, und wählen Sie **Checkout this commit** (diesen Commit auschecken), um
Ihre Dateien so zu sehen, wie sie damals waren.

![Der Dialog Checkout Commit](../../../../assets/manual/checkout/commit.png)

Sie sind jetzt auf keinem Branch. Git nennt das *detached HEAD* (losgelöster HEAD). Sie können sich gefahrlos umsehen und Ihr Projekt
ausführen.

:::caution
Commits, die Sie hier erstellen, gehören zu keinem Branch und gehen leicht verloren. Um sie zu behalten,
[erstellen Sie einen Branch](/de/manual/branches/#einen-branch-erstellen), bevor Sie etwas anderes auschecken.
:::
