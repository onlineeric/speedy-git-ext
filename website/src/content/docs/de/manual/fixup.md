---
title: Fixup-Commits
description: Einen älteren Commit in zwei Schritten korrigieren, ohne die Historie sofort zu ändern.
---

Ein Fixup-Commit (Korrektur-Commit) sagt: „Das gehört zu jenem älteren Commit (gespeicherten Stand).“ Sie erstellen ihn jetzt, und ein
späterer [Rebase](/de/manual/rebase/) (auf neue Basis setzen) vereint die beiden. Das ist nützlich, während Ihre Arbeit begutachtet wird: Die Reviewer
sehen jede Korrektur, und die endgültige Historie ist sauber.

![Der Dialog Create Fixup Commit](../../../../assets/manual/fixup/dialog.png)

## Einen erstellen

1. [Stagen](/de/manual/uncommitted-changes/) (vormerken) Sie die Änderungen, die den älteren Commit korrigieren.
2. Klicken Sie mit der rechten Maustaste auf diesen älteren Commit, und wählen Sie **Create Fixup Commit...** (Fixup-Commit erstellen).
3. Wählen Sie eine Art und was aufgenommen werden soll.
4. Klicken Sie auf **Create Commit** (Commit erstellen).

![Create Fixup Commit... im Kontextmenü eines Commits](../../../../assets/manual/fixup/menu.png)

| Art | Änderungen | Nachricht des älteren Commits | Git-Option |
| --- | --- | --- | --- |
| **Fixup** (Korrigieren) | Fügt Ihre hinzu | Bleibt gleich | `--fixup` |
| **Squash** (Vereinen) | Fügt Ihre hinzu | Wird mit der Nachricht dieses Commits vereint. Sie können eigenen Text hinzufügen | `--squash` |
| **Amend** (Ändern) | Fügt Ihre hinzu | Wird durch die Nachricht ersetzt, die Sie eingeben | `--fixup=amend:` |
| **Reword** (Umformulieren) | Keine | Wird durch die Nachricht ersetzt, die Sie eingeben | `--fixup=reword:` |

**Amend** und **Reword** brauchen Git 2.32 oder neuer.

| Aufnehmen | Was in den Commit kommt |
| --- | --- |
| **Staged changes only** (nur gestagte Änderungen) | Die Dateien, die Sie gestagt haben |
| **All tracked changes** (alle verfolgten Änderungen) | Jede Änderung in Dateien, die Git schon kennt |

Neue, nicht verfolgte Dateien werden nie aufgenommen. Stagen Sie sie zuerst.

Ist nichts gestagt, ist **All tracked changes** schon gewählt. Prüfen Sie also, ob Sie wirklich alle möchten. Hat sich gar nichts geändert,
lassen sich nur **Amend** und **Reword** verwenden.

![Nur die Nachricht eines älteren Commits ersetzen](../../../../assets/manual/fixup/reword.png)

Der neue Commit erscheint an der Spitze Ihres Branches (Zweigs). Seine Nachricht beginnt mit `fixup!`, `squash!` oder `amend!`, gefolgt von
der ersten Zeile des älteren Commits. Ändern Sie diese Zeile nicht: Git findet damit den älteren Commit.

## Die Commits vereinen

Starten Sie einen [Rebase](/de/manual/rebase/) oder einen [interaktiven Rebase](/de/manual/interactive-rebase/) von einem Commit **vor** dem
älteren. Speedy Git findet die Fixup-Commits und aktiviert **Autosquash** (automatisches Vereinen) für Sie.

:::caution
Der Rebase schreibt die Historie um. Haben Sie den Branch schon gepusht (hochgeladen), müssen Sie danach einen Force-Push ausführen (das
Hochladen erzwingen).
:::

Gehört der ältere Commit nicht zu Ihrem aktuellen Branch, warnt Sie der Dialog, weil kein Rebase dieses Branches die beiden vereinen kann.
