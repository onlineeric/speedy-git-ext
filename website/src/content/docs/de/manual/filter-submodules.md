---
title: Submodule filtern
description: Den Graphen zwischen einem Repository und seinen Submodulen umschalten.
---

Ein Submodul (submodule) ist ein Repository (Projektarchiv) in einem anderen Repository, mit eigener Historie. Die zweite
Auswahlliste in der Symbolleiste schaltet den Graphen zwischen dem Hauptrepository, dem übergeordneten Repository (parent), und
seinen Submodulen um.

![Das übergeordnete Repository und seine zwei Submodule](../../../../assets/manual/filter-submodules/list.png)

## Ein Submodul ansehen

1. Klicken Sie auf die zweite Auswahlliste. Das übergeordnete Repository steht an erster Stelle und ist mit **(parent)**
   gekennzeichnet.
2. Ist die Liste lang, tippen Sie einen Teil des Namens ein, um sie zu verkürzen.
3. Klicken Sie auf ein Submodul.

Der Graph zeigt die Commits (gespeicherten Stände) und Branches (Zweige) des Submoduls. Alles, was Sie jetzt tun, etwa ein
Checkout (Auschecken) oder ein Fetch (Abrufen), geschieht im Submodul und nicht im übergeordneten Repository.

![Der Graph eines Submoduls](../../../../assets/manual/filter-submodules/submodule.png)

Um zurückzukehren, öffnen Sie die Auswahlliste erneut, und wählen Sie den Namen mit **(parent)**.

:::note
Beim Wechsel werden die Filter, die Suche und der Vergleich gelöscht.
:::

## Wenn die Auswahlliste fehlt

Die Auswahlliste erscheint nur, wenn das Repository mindestens ein einsatzbereites Submodul hat. Nach dem Klonen eines
Repositorys können seine Submodule noch leere Ordner sein. Führen Sie dies in einem Terminal aus, um sie herunterzuladen, und
klicken Sie dann auf **Refresh** (Aktualisieren):

```bash
git submodule update --init
```

## Ein geändertes Submodul im übergeordneten Repository

Das übergeordnete Repository merkt sich nur, welchen Commit des Submoduls es verwendet. In den
[Commit-Details](/de/manual/commit-details/) trägt ein geändertes Submodul deshalb das Kennzeichen **SUB**, und sein Diff
(Unterschied) zeigt, wie ein Commit-Hash (Prüfsumme) durch einen anderen ersetzt wurde.
