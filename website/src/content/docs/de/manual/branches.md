---
title: Branches
description: Branches erstellen, umbenennen und löschen.
---

Ein Branch (Zweig) ist ein Arbeitsstrang mit einem Namen. Auf dieser Seite geht es um die Branches selbst. Wie Sie zwischen ihnen
wechseln, steht unter [Checkout](/de/manual/checkout/) (Auschecken).

![Das Kontextmenü eines Branches](../../../../assets/manual/branches/menu.png)

## Einen Branch erstellen

1. Klicken Sie mit der rechten Maustaste auf den Commit (gespeicherten Stand), bei dem der Branch beginnen soll, und wählen Sie
   **Create Branch Here...** (Branch hier erstellen).
2. Geben Sie einen Namen ein. Ist etwas darin nicht erlaubt, sagt Ihnen eine Meldung, was.
3. Aktivieren Sie **Checkout this branch after creating** (diesen Branch nach dem Erstellen auschecken), wenn Sie gleich darauf arbeiten
   möchten.
4. Klicken Sie auf **Create Branch** (Branch erstellen).

![Der Dialog Create Branch](../../../../assets/manual/branches/create.png)

Der neue Branch liegt nur auf Ihrem Computer, bis Sie ihn mit einem [Push](/de/manual/push/) (Hochladen) senden. Verwenden Sie die
VS-Code-Einstellung `git.branchPrefix`, beginnt der Name mit diesem Präfix.

## Einen Branch umbenennen

Klicken Sie mit der rechten Maustaste auf das Badge eines lokalen Branches, wählen Sie **Rename Branch...** (Branch umbenennen), geben Sie
den neuen Namen ein, und klicken Sie auf **OK**.

![Der Dialog Rename Branch](../../../../assets/manual/branches/rename.png)

Das ändert nur den Branch auf Ihrem Computer. Ein Branch auf dem Remote (entfernten Repository) behält seinen alten Namen.

## Einen Branch löschen

1. Klicken Sie mit der rechten Maustaste auf das Badge eines lokalen Branches, und wählen Sie **Delete Branch** (Branch löschen). Den
   Branch, auf dem Sie sind, können Sie nicht löschen.
2. Aktivieren Sie **Also delete remote branch** (auch Remote-Branch löschen), wenn Sie ihn auch auf dem Remote löschen möchten.
3. Klicken Sie auf **Delete** (Löschen).

![Der Dialog Delete Branch](../../../../assets/manual/branches/delete.png)

Enthält der Branch Commits, die nicht gemergt (zusammengeführt) sind, lehnt Git ab. Speedy Git fragt dann, ob das Löschen erzwungen werden soll.

![Der Dialog Force Delete Branch](../../../../assets/manual/branches/force-delete.png)

:::danger
Mit **Force Delete** (Löschen erzwingen) können Commits verloren gehen, die nur auf diesem Branch liegen.
:::

Um nur den Branch auf dem Remote zu löschen, klicken Sie mit der rechten Maustaste auf ein Remote-Badge wie `origin/feature/wishlist`, und
wählen Sie **Delete Remote Branch** (Remote-Branch löschen). Das betrifft alle, die dieses Remote verwenden.

Klicken Sie vorher in der Symbolleiste auf **Fetch** (Abrufen), um Commits zu sehen, die andere dorthin gepusht haben.

Hat sich der Branch in Ihrem Repository (Projektarchiv) bewegt, während der Dialog offen war, löscht Speedy Git nichts, damit Sie ihn sich
noch einmal ansehen können.

## Was Sie sonst noch mit einem Branch tun können

- Ihn [mergen](/de/manual/merge/) oder einen [Rebase](/de/manual/rebase/) (auf neue Basis setzen) auf ihn ausführen
- Ihn [pushen](/de/manual/push/), [pullen](/de/manual/pull/) (holen und zusammenführen) oder per
  [Fast-forward](/de/manual/fast-forward/) (Vorspulen) aktualisieren
- [Nur diesen Branch](/de/manual/filter-branches/) im Graphen anzeigen
- Ihn [in einem eigenen Ordner öffnen](/de/manual/worktree-create/)
- Ihn mit einem anderen Branch [vergleichen](/de/manual/compare/)
