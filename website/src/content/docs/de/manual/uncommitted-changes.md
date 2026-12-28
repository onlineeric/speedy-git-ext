---
title: Nicht committete Änderungen
description: Änderungen sehen, stagen und verwerfen, die Sie noch nicht committet haben.
---

Wenn Sie Dateien ändern, erscheint ganz oben im Graphen eine Zeile namens **Uncommitted Changes** (nicht committete Änderungen). Sie
zählt Ihre gestagten (vorgemerkten), geänderten und nicht verfolgten Dateien. Klicken Sie darauf, um sie zu sehen.

![Die Zeile Uncommitted Changes und ihre Dateien im Detailbereich](../../../../assets/manual/uncommitted-changes/overview.png)

Der Bereich hat zwei Listen:

- **Staged Changes** (gestagte Änderungen) gehören zu Ihrem nächsten Commit (gespeicherten Stand).
- **Unstaged Changes** (nicht gestagte Änderungen) gehören nicht dazu. Auch neue Dateien, die Git noch nicht verfolgt, stehen hier,
  gekennzeichnet mit **U**.

Während eines angehaltenen Merges (Zusammenführung), Rebases (auf neue Basis setzen) oder Cherry-Picks (einzelne Commits übernehmen) zeigt
eine dritte Liste die Dateien mit Konflikten. Siehe [Konflikte lösen](/de/manual/resolve-conflicts/).

Speedy Git erstellt keine gewöhnlichen Commits. Sind Ihre Dateien gestagt, schreiben Sie die Nachricht und committen in der Ansicht
**Source Control** (Quellcodeverwaltung) von VS Code.

## Mit einer Datei arbeiten

Klicken Sie auf einen Dateinamen, um den Diff (Unterschied) zu öffnen. Die Symbole hinter dem Namen können mehr:

| Symbol | Was es tut |
| --- | --- |
| **↑ Stage file** (Datei stagen) | Verschiebt die Datei zu **Staged Changes** |
| **↓ Unstage file** (Datei unstagen) | Verschiebt sie zurück |
| **Discard changes** (Änderungen verwerfen, Papierkorb) | Wirft die nicht gestagten Änderungen nach einer Rückfrage weg |
| **Copy relative path** (relativen Pfad kopieren) | Kopiert den Pfad der Datei |
| **Open current version** (aktuelle Version öffnen) | Öffnet die Datei im Editor |

Die letzten zwei erscheinen, solange die Maus über der Datei steht.

**Stage All** (alle stagen) und **Unstage All** (alle unstagen) über den Listen verschieben alle Dateien. Das Symbol daneben öffnet alle
Diffs der Liste in einem Editor.

## Änderungen verwerfen

![Der Dialog, der nachfragt, bevor er eine Datei verwirft](../../../../assets/manual/uncommitted-changes/discard.png)

Das Verwerfen stellt die gestagte Version der Datei wieder her oder, wenn nichts gestagt ist, die committete. Eine neue, nicht
verfolgte Datei wird gelöscht.

:::danger
Git behält keine Kopie der verworfenen Änderungen. Brauchen Sie sie vielleicht später noch, legen Sie sie stattdessen in einen
[Stash](/de/manual/stashes/) (beiseitegelegte Änderungen).
:::

## Mit allen Dateien arbeiten

Klicken Sie mit der rechten Maustaste auf die Zeile **Uncommitted Changes**.

![Das Kontextmenü der Zeile Uncommitted Changes](../../../../assets/manual/uncommitted-changes/menu.png)

| Befehl | Was er tut | Git-Befehl |
| --- | --- | --- |
| **Stage All Changes** (alle Änderungen stagen) | Stagt alles, auch neue Dateien | `git add -A` |
| **Unstage All Changes** (alle Änderungen unstagen) | Leert die Liste der gestagten Dateien. Ihre Dateien bleiben, wie sie sind | `git reset HEAD` |
| **Select files for...** (Dateien auswählen für …) | Lässt Sie zuerst [Dateien auswählen](/de/manual/select-files/) | |
| **Stash Everything…** (alles stashen) | [Legt alle Änderungen](/de/manual/stashes/) für später beiseite | `git stash push --include-untracked` |
| **Discard All Unstaged Changes** (alle nicht gestagten Änderungen verwerfen) | Wirft alles weg, was nicht gestagt ist | `git checkout -- . && git clean -fd` |
| **Set as Compare Base** (als Vergleichsbasis festlegen) und **Compare with Base** (mit Basis vergleichen) | [Vergleichen](/de/manual/compare/) Ihre Dateien mit etwas anderem | |
| **Refresh** (Aktualisieren) | Liest das Repository (Projektarchiv) neu ein | |

Ein Befehl erscheint nur, wenn es etwas für ihn zu tun gibt.

![Der Dialog, der nachfragt, bevor er alle nicht gestagten Änderungen verwirft](../../../../assets/manual/uncommitted-changes/discard-all.png)

:::danger
**Discard All** (alles verwerfen) löscht auch jede nicht verfolgte Datei. Dateien, die Git ignoriert, sind sicher.
:::
