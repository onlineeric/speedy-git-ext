---
title: Stashes
description: Änderungen für später beiseitelegen und wieder zurückholen.
---

Ein Stash (beiseitegelegte Änderungen) bewahrt unfertige Änderungen für Sie auf, damit Sie mit sauberen Dateien an etwas anderem arbeiten
können. Stashes erscheinen im Graphen, jeder bei dem Commit (gespeicherten Stand), auf dem Sie ihn erstellt haben.

![Ein neuer Stash im Graphen, mit seinen Dateien im Detailbereich](../../../../assets/manual/stashes/details.png)

## Einen Stash erstellen

1. Klicken Sie mit der rechten Maustaste auf die Zeile **Uncommitted Changes** (nicht committete Änderungen), und wählen Sie
   **Stash Everything…** (alles stashen).
2. Geben Sie eine Nachricht ein, damit Sie den Stash später wiedererkennen. Sie können sie auch leer lassen.
3. Klicken Sie auf **Stash** (Stashen).

![Der Dialog Stash Everything](../../../../assets/manual/stashes/create.png)

Das legt alle Ihre Änderungen beiseite, auch nicht verfolgte Dateien. Um nur einige Dateien zu stashen, verwenden Sie
[Dateien auswählen](/de/manual/select-files/#nur-einige-dateien-stashen).

## In einen Stash hineinsehen

Klicken Sie auf die Zeile des Stashes. Der [Detailbereich](/de/manual/commit-details/) listet seine Dateien auf, nicht verfolgte in einer
eigenen Liste. Klicken Sie auf einen Dateinamen, um den Diff (Unterschied) zu öffnen.

## Die Änderungen zurückholen

Klicken Sie mit der rechten Maustaste auf die Zeile oder das Badge des Stashes.

![Das Kontextmenü eines Stashes](../../../../assets/manual/stashes/menu.png)

| Befehl | Was er tut | Git-Befehl |
| --- | --- | --- |
| **Apply Stash** (Stash anwenden) | Holt die Änderungen zurück und behält den Stash | `git stash apply` |
| **Pop Stash** (Stash anwenden und entfernen) | Holt die Änderungen zurück und entfernt den Stash | `git stash pop` |
| **Drop Stash** (Stash löschen) | Löscht den Stash, ohne ihn zu verwenden | `git stash drop` |
| **Copy Commit Hash** (Commit-Hash kopieren) | Kopiert den Hash (Prüfsumme) des Stashes | |

**Apply Stash** und **Pop Stash** starten sofort, auf dem Branch (Zweig), auf dem Sie gerade sind. Gestagte (vorgemerkte) Änderungen an
vorhandenen Dateien kommen nicht gestagt zurück.

- Haben dieselben Dateien nicht committete Änderungen, lehnt Git ab und ändert nichts. Committen oder stashen Sie diese Änderungen zuerst.
- Haben neuere Commits die Dateien geändert, kann Git darin einen Konflikt kennzeichnen.

In beiden Fällen bleibt der Stash erhalten, auch nach **Pop Stash**.

## Einen Stash löschen

![Der Dialog, der nachfragt, bevor er einen Stash löscht](../../../../assets/manual/stashes/drop.png)

:::danger
**Drop Stash** lässt sich nicht rückgängig machen.
:::

Die Zahl in `stash@{0}` ist der Platz des Stashes in der Liste, und `0` ist der neueste. Die Zahlen ändern sich, wenn Sie einen Stash
hinzufügen oder entfernen.
