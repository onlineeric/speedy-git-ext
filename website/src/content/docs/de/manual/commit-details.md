---
title: Commit-Details
description: Sehen, wer einen Commit erstellt hat, warum, und was er geändert hat.
---

Der Detailbereich zeigt alles über einen Commit (gespeicherten Stand): seine Nachricht, den Autor, die Signatur und die geänderten
Dateien. Von hier aus öffnen Sie jede Änderung als Diff (Unterschied).

![Der Detailbereich unter dem Graphen](../../../../assets/manual/commit-details/overview.png)

## Den Bereich öffnen und schließen

1. Klicken Sie im Graphen auf einen Commit.
2. Drücken Sie `↑` oder `↓`, um zum Commit darüber oder darunter zu gehen.
3. Drücken Sie `Esc`, oder klicken Sie im Bereich auf **×**, um ihn zu schließen.

Mit **Move** (Verschieben) platzieren Sie den Bereich rechts neben dem Graphen oder darunter. Ziehen Sie an seinem Rand, um die Größe
zu ändern. Speedy Git merkt sich beides.

![Der Detailbereich rechts neben dem Graphen](../../../../assets/manual/commit-details/right.png)

## Die Angaben zum Commit lesen

![Hash, Eltern-Commit, Autor, Datum, Nachricht und Signatur](../../../../assets/manual/commit-details/information.png)

| Zeile | Was sie zeigt |
| --- | --- |
| **Hash** (Prüfsumme) | Den vollständigen Hash des Commits. Ein Klick kopiert ihn |
| **Parent** (Eltern-Commit) | Den Commit vor diesem. Ein Merge (Zusammenführung) hat zwei oder mehr |
| **Child** (Kind-Commit) | Die Commits, die direkt auf diesem aufbauen, falls welche geladen sind |
| **Author** (Autor) | Wer die Änderung geschrieben hat. Halten Sie die Maus über den Namen, um die E-Mail-Adresse zu sehen |
| **Date** (Datum) | Wann die Änderung geschrieben wurde |
| **Committer** (Ersteller des Commits) | Wer den Commit erstellt hat. Erscheint nur, wenn es jemand anderes als der Autor ist |

Unter diesen Zeilen steht der Rest der Commit-Nachricht. Verweise wie `#123` oder eine Ticketnummer sind Links, wenn dafür
[automatische Links](/de/manual/autolinks/) eingerichtet sind.

### Zu einem Eltern- oder Kind-Commit gehen

Klicken Sie auf das Zielsymbol neben einem Hash, um zu diesem Commit zu springen. Ein Klick auf den Hash selbst kopiert ihn.

![Ein Merge-Commit mit zwei Eltern-Commits und drei Kind-Commits](../../../../assets/manual/commit-details/merge.png)

Ein Hinweis erscheint, wenn Kind-Commits fehlen könnten, zum Beispiel weil ein Datumsfilter aktiv ist.

### Die Signatur prüfen

| Beschriftung | Bedeutung |
| --- | --- |
| **Verified** (Verifiziert) | Die Signatur ist gültig, und Sie vertrauen der Person, die signiert hat |
| **Bad Signature** (Ungültige Signatur) | Die Signatur passt nicht zum Commit. Vertrauen Sie ihm nicht |
| **Signed, …** (Signiert, …) | Der Commit ist signiert, aber Git auf Ihrem Computer kann das nicht bestätigen. Die Beschriftung nennt den Grund |
| **No signature** (Keine Signatur) | Der Commit ist nicht signiert |

Klicken Sie auf das Symbol **ⓘ**, um zu lesen, wie Signaturen geprüft werden, oder lesen Sie [Signaturen](/de/manual/signatures/).

## Sehen, was sich geändert hat

![Die Liste der geänderten Dateien, mit Symbolen bei der Datei unter der Maus](../../../../assets/manual/commit-details/files-list.png)

Klicken Sie auf einen Dateinamen, um den Diff zu öffnen. Bei einer gelöschten Datei öffnet sich stattdessen die letzte Version. Um die
Datei zu bearbeiten, klicken Sie oben rechts im Diff auf **Open File** (Datei öffnen).

Der Buchstabe vor jeder Datei sagt, was mit ihr geschehen ist: **M** geändert, **A** hinzugefügt, **D** gelöscht, **R** umbenannt,
**C** kopiert, **U** nicht verfolgt. Die Zahlen hinter dem Namen zählen hinzugefügte und entfernte Zeilen. Das Kennzeichen **SUB**
steht für ein Submodul (submodule); sein Diff zeigt nur, auf welchen Commit es verweist.

Halten Sie die Maus über eine Datei, um weitere Symbole zu sehen, von links nach rechts:

| Symbol | Was es tut |
| --- | --- |
| **Copy relative path** (relativen Pfad kopieren) | Kopiert den Pfad der Datei im Repository (Projektarchiv) |
| **Open file at this commit** (Datei in diesem Commit öffnen) | Öffnet die ganze Datei, wie sie in diesem Commit war |
| **Open current version** (aktuelle Version öffnen) | Öffnet die Datei, wie sie jetzt ist, damit Sie sie bearbeiten können |

### Zwischen Liste und Baum wechseln

Die zwei Symbole über den Dateien wechseln zwischen **List view** (Listenansicht) und **Tree view** (Baumansicht). Im Baum klicken Sie
auf einen Ordner, um ihn auf- oder zuzuklappen.

![Dieselben Dateien in der Baumansicht](../../../../assets/manual/commit-details/files-tree.png)

### Alle Änderungen auf einmal öffnen

Klicken Sie auf **Open Changes** (Änderungen öffnen), das letzte Symbol über den Dateien. Alle Diffs des Commits öffnen sich zusammen in
einem Tab.

![Alle Änderungen eines Commits in einem Tab](../../../../assets/manual/commit-details/open-changes.png)

## Ihre nicht committeten Änderungen sehen

Klicken Sie ganz oben im Graphen auf **Uncommitted Changes** (nicht committete Änderungen). Der Bereich teilt Ihre Dateien dann in
**Staged Changes** (gestagte, also vorgemerkte Änderungen) und **Unstaged Changes** (nicht gestagte Änderungen). Während eines Merges, Rebases (auf
neue Basis setzen) oder Cherry-Picks (einzelne Commits übernehmen) stehen Dateien mit Konflikten an erster Stelle.

![Gestagte und nicht gestagte Dateien](../../../../assets/manual/commit-details/uncommitted.png)

| Element | Was es tut |
| --- | --- |
| **Stage file** (Datei stagen, Pfeil nach oben) | Nimmt die Datei in den nächsten Commit auf |
| **Unstage file** (Datei unstagen, Pfeil nach unten) | Nimmt die Datei aus dem nächsten Commit heraus. Ihre Änderungen bleiben |
| **Discard changes** (Änderungen verwerfen, Papierkorb) | Wirft die nicht gestagten Änderungen an der Datei weg |
| **Stage All** (alle stagen) und **Unstage All** (alle unstagen) | Tun dasselbe für jede Datei der Gruppe |

:::danger
**Discard changes** lässt sich nicht rückgängig machen. Bei einer nicht verfolgten Datei löscht es die Datei, bei einem Ordner die nicht
verfolgten Dateien darin. Speedy Git fragt vorher nach und zeigt zuerst den Git-Befehl.
:::

Weitere Wege, einen Commit vorzubereiten, stehen unter [Nicht committete Änderungen](/de/manual/uncommitted-changes/).

## Sehen, was in einem Stash steckt

Klicken Sie auf einen [Stash](/de/manual/stashes/) (beiseitegelegte Änderungen), um seine Änderungen zu sehen. Neue Dateien im Stash
stehen gesondert unter **Untracked Files** (nicht verfolgte Dateien).
