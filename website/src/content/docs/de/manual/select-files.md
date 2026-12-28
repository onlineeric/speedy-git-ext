---
title: Dateien auswählen
description: Nur die Dateien stagen, unstagen, verwerfen oder stashen, die Sie auswählen.
---

Verwenden Sie diesen Dialog, wenn eine Aktion für einige Ihrer Dateien gelten soll, aber nicht für alle.

![Zwei ausgewählte Dateien, bereit zum Stagen](../../../../assets/manual/select-files/stage.png)

## Dateien und eine Aktion wählen

1. Klicken Sie mit der rechten Maustaste auf die Zeile **Uncommitted Changes** (nicht committete Änderungen), und wählen Sie **Select
   files for...** (Dateien auswählen für …).
2. Haken Sie die Dateien an. Das Kästchen neben **Staged** (gestagt, vorgemerkt) oder **Unstaged** (nicht gestagt) hakt die ganze Liste an.
3. Wählen Sie eine Aktion. Jede zeigt den Git-Befehl, den sie ausführen wird.
4. Klicken Sie auf die Schaltfläche ganz unten. Sie nennt die Aktion und die Anzahl der Dateien, zum Beispiel **Stage (2)**.

| Aktion | Wirkt auf | Was sie tut |
| --- | --- | --- |
| **Stage** (Stagen) | Nicht gestagte Dateien | Nimmt sie in Ihren nächsten Commit (gespeicherten Stand) auf |
| **Unstage** (Unstagen) | Gestagte Dateien | Nimmt sie aus Ihrem nächsten Commit heraus |
| **Discard** (Verwerfen) | Nicht gestagte Dateien | Wirft ihre Änderungen weg und löscht nicht verfolgte Dateien. Sie werden noch einmal gefragt |
| **Stash with message** (Stash mit Nachricht) | Alle Dateien | Legt sie in einem neuen [Stash](/de/manual/stashes/) (beiseitegelegte Änderungen) ab |

Eine Aktion ist grau, wenn sie zu keiner der angehakten Dateien passt. Der Dialog bleibt offen, damit Sie mit anderen Dateien
weitermachen können. Klicken Sie auf **Close** (Schließen), wenn Sie fertig sind.

Die zwei Symbole neben jeder Liste wechseln zwischen einer Liste und einem Ordnerbaum. Im Baum können Sie einen ganzen Ordner anhaken.

## Nur einige Dateien stashen

![Die Aktion Stash mit einer Nachricht](../../../../assets/manual/select-files/stash.png)

Wählen Sie **Stash with message**, und geben Sie eine Nachricht ein, oder lassen Sie sie leer, um eine automatische zu erhalten. Die
anderen Dateien bleiben, wie sie sind.

Haben Sie eine Datei umbenannt, verwenden Sie stattdessen [Stash Everything…](/de/manual/stashes/#einen-stash-erstellen) (alles stashen).
Git kann eine gestagte Umbenennung nicht zusammen mit nur einigen Dateien stashen.

:::caution
Verwerfen Sie geänderte Dateien und neue Dateien (gekennzeichnet mit **U**) in zwei getrennten Schritten. Verwerfen Sie beide zusammen,
löscht Version 5.27.2 die neuen Dateien, lässt aber die Änderungen in den anderen bestehen.
:::

:::danger
Git behält keine Kopie der verworfenen Änderungen.
:::
