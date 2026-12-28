---
title: Pull
description: Die neuesten Commits vom Remote in den ausgecheckten Branch holen.
---

Ein Pull (Holen und Zusammenführen) ruft neue Commits (gespeicherte Stände) ab (Fetch) und fügt sie dem Branch (Zweig) hinzu, den Sie
ausgecheckt haben (Checkout). Auch Ihre Dateien ändern sich.

| Vorher | Nachher |
| --- | --- |
| ![origin/main ist zwei Commits weiter als main](../../../../assets/manual/pull/before.png) | ![main und origin/main stehen auf demselben Commit](../../../../assets/manual/pull/after.png) |

## Den aktuellen Branch pullen

1. [Committen](/de/manual/uncommitted-changes/) oder [stashen](/de/manual/stashes/) (beiseitelegen) Sie Ihre Änderungen, damit sie nicht im Weg
   sind.
2. Klicken Sie mit der rechten Maustaste auf das Badge des ausgecheckten Branches, und wählen Sie **Pull Branch** (Branch pullen). Es beginnt
   sofort, ohne Dialog.

![Pull Branch im Menü des aktuellen Branches](../../../../assets/manual/pull/menu.png)

Speedy Git führt `git pull` aus. Git holt vom *Upstream* des Branches, also von dem Remote-Branch (Zweig im entfernten Repository), mit dem er
verbunden ist. Gibt es keinen, meldet Git, dass Tracking-Informationen fehlen („no tracking information“). Führen Sie einmal einen
[Push](/de/manual/push/) (Hochladen) mit **--set-upstream / -u** (Upstream festlegen) aus, um beide zu verbinden.

Sie können nur den ausgecheckten Branch pullen. Für einen anderen verwenden Sie [Fast-forward](/de/manual/fast-forward/) (Vorspulen).

## Wenn beide Seiten neue Commits haben

Git muss wissen, ob es einen Merge (Zusammenführung) oder einen Rebase (auf neue Basis setzen) ausführen soll. Haben Sie das noch nicht
festgelegt, hält es mit der Meldung „Need to specify how to reconcile divergent branches“ (Es muss festgelegt werden, wie auseinandergelaufene
Branches vereint werden) an. Legen Sie es einmal in einem Terminal fest:

```bash
git config --global pull.rebase false   # merge
git config --global pull.rebase true    # rebase
```

Sie können die Einstellung auch lassen, wie sie ist, und beim Badge des Remote-Branches [Merge](/de/manual/merge/) oder
[Rebase](/de/manual/rebase/) verwenden. Bei beiden können Sie die neuen Commits zuerst ansehen.

Haben sich auf beiden Seiten dieselben Zeilen geändert, müssen Sie [die Konflikte lösen](/de/manual/resolve-conflicts/).
