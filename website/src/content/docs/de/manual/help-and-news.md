---
title: Help und News
description: Die Bedeutung eines Badges nachschlagen, Hilfe bekommen und die Versionshinweise lesen.
---

Drei Schaltflächen am rechten Ende der Symbolleiste beantworten Fragen. **News** (Neuigkeiten) zeigt, was sich in jeder Version
geändert hat, **Manuals** (Handbuch) öffnet die englische Fassung dieses Handbuchs im Browser, und **Help** (Hilfe) erklärt die
Badges (die kleinen Kennzeichen) im Graphen und verlinkt auf den Support.

## Die Legende der Badges lesen

Klicken Sie auf **Help**. Unter einem Link zu dieser Website zeigt der Dialog alle Arten von Badges.

![Der Dialog Help mit der Legende der Badges](../../../../assets/manual/help-and-news/help.png)

Die Symbole folgen einer Regel: Die Gabelung bedeutet, dass ein Branch (Zweig) auf Ihrem Computer existiert, die Wolke, dass er
auf einem Remote (entfernten Repository) existiert. Ein Branch mit beiden Symbolen ist an beiden Orten.

| Badge | Bedeutung |
| --- | --- |
| Gabelung | Ein lokaler Branch (local branch), der nicht auf einem Remote liegt |
| Wolke | Ein Remote-Branch (remote branch) ohne lokalen Branch dieses Namens |
| Gabelung und Wolke | Der Branch existiert an beiden Orten. Bei mehreren Remotes nennt die Zahl hinter der Wolke ihre Anzahl |
| Umrandung und Worktree-Symbol | Der Branch ist in einem verknüpften Worktree (Arbeitsverzeichnis) ausgecheckt (Checkout) |
| Ring vor den Badges | HEAD (aktuelle Position), der Commit (gespeicherte Stand), den Sie ausgecheckt haben |
| Etikett-Symbol | Ein Tag (Markierung) |
| Kein Symbol | Ein Stash (beiseitegelegte Änderungen) |

Liegen Ihr lokaler Branch und der Remote-Branch auf verschiedenen Commits, sehen Sie zwei getrennte Badges.

Halten Sie die Maus über ein Badge, um mehr zu sehen, etwa die Namen der Remotes oder die Nachricht eines Tags. Ein
Doppelklick auf das Badge eines Branches wechselt zu diesem Branch.

## Hilfe bekommen

Scrollen Sie im Dialog **Help** nach unten. Klicken Sie auf einen Link, um ihn im Browser zu öffnen, oder auf das
Kopiersymbol, um die Adresse für Fragen und Fehlerberichte zu kopieren.

![Links zu GitHub Issues, Quellcode, Changelog und Marketplace](../../../../assets/manual/help-and-news/links.png)

Die Version von Speedy Git steht unten links. Geben Sie sie an, wenn Sie einen Fehler melden. Was sonst noch hilft, steht auf
der Seite [Support](/de/support/).

## Versionshinweise lesen

Klicken Sie auf **News**. Der Dialog öffnet sich mit den neuesten Versionshinweisen. Mit den Pfeilen am unteren Rand blättern
Sie zu älteren oder neueren.

![Die Versionshinweise einer Version](../../../../assets/manual/help-and-news/news.png)

Nachdem Sie Speedy Git installiert oder auf eine Version mit neuen Hinweisen aktualisiert haben, öffnet sich dieser Dialog
einmal von selbst, sobald Sie den ersten Graphen öffnen. **Close** (Schließen) ist nach drei Sekunden verfügbar. Nicht jede
Version hat hier Hinweise; der [Changelog](/de/changelog/) führt alle auf.
