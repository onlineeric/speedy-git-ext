---
title: Push
description: Ihre Commits an ein Remote senden und nach dem Umschreiben der Historie einen Force-Push ausführen.
---

Ein Push (Hochladen) sendet die Commits (gespeicherten Stände) eines Branches (Zweigs) an ein Remote (entferntes Repository), damit andere sie
holen können.

![Der Dialog Push Branch](../../../../assets/manual/push/dialog.png)

## Einen Branch pushen

1. Klicken Sie mit der rechten Maustaste auf das Badge eines lokalen Branches, und wählen Sie **Push Branch** (Branch pushen). Sie müssen ihn
   vorher nicht auschecken (Checkout).
2. Wählen Sie das **Remote** (entferntes Repository). Gibt es `origin`, ist es schon gewählt.
3. Klicken Sie auf **Execute** (Ausführen).

![Push Branch im Menü eines Branches](../../../../assets/manual/push/menu.png)

Lassen Sie **--set-upstream / -u** (Upstream festlegen) aktiviert. Es verbindet Ihren Branch mit dem auf dem Remote, und
[Pull](/de/manual/pull/) (Holen und Zusammenführen) braucht diese Verbindung. Deaktivieren Sie es, wenn Sie an ein zweites Remote pushen, aber
weiterhin vom ersten pullen möchten.

Speedy Git führt den Befehl aus, der unten im Dialog steht, zum Beispiel `git push -u origin main`.

Nach dem Push teilen sich Ihr Branch und der Remote-Branch ein Badge.

![main und origin/main in einem Badge](../../../../assets/manual/push/after.png)

## Wenn der Push abgelehnt wird

Git lehnt einen Push ab, wenn das Remote Commits hat, die Ihrem Branch fehlen. Führen Sie einen [Fetch](/de/manual/fetch/) (Abrufen) aus, um sie
zu sehen, checken Sie Ihren Branch aus, führen Sie einen [Pull](/de/manual/pull/) aus, und pushen Sie noch einmal.

Wenn Git den Push ablehnt, direkt nachdem Sie schon gepushte Commits per Amend (letzten Commit ändern), Rebase (auf neue Basis setzen) oder Drop (Entfernen)
verändert haben, brauchen Sie einen Force-Push (erzwungenes Hochladen).

## Force-Push

Ein Force-Push ersetzt den Branch auf dem Remote durch Ihren.

![Der Dialog mit gewähltem --force-with-lease und einer Warnung](../../../../assets/manual/push/force.png)

| Push-Modus | Was er tut |
| --- | --- |
| **Normal** (Normal) | Fügt nur Commits hinzu. Kann nichts entfernen |
| **--force-with-lease** | Ersetzt den Remote-Branch, aber nur, wenn er noch dort steht, wo er bei Ihrem letzten Fetch stand. Wählen Sie diesen |
| **--force** | Ersetzt den Remote-Branch, egal was dort liegt |

:::danger
Commits, die nur auf dem Remote-Branch liegen, verschwinden von dort. Sehen Sie sich vor dem Force-Push den Graphen an: Zeigt `origin/<branch>`
Commits von anderen, holen Sie diese zuerst in Ihren Branch. Speedy Git führt von selbst Fetches aus, deshalb hindert **--force-with-lease** Sie
nicht daran, Commits zu ersetzen, die der Graph schon zeigt.
:::

Bewegt ein Fetch den Remote-Branch im Graphen, während der Dialog offen ist, führt Speedy Git keinen Force-Push aus und sagt es Ihnen. Mit
**--force** werden Commits, die noch nicht abgerufen wurden, ohne Warnung überschrieben.

Wie Sie ein Tag (Markierung) pushen, steht unter [Tags](/de/manual/tags/). Wie Sie einen Branch auf einem Remote löschen, steht unter
[Branches](/de/manual/branches/).
