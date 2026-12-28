---
title: Filterbereich
description: Nur Commits bestimmter Autoren, Zeiträume oder Nachrichten anzeigen.
---

Der Filterbereich beantwortet Fragen wie „Was habe ich letzte Woche gemacht?“. Er blendet die Commits (gespeicherten Stände)
aus, die nicht passen, und behält die Linien zwischen den übrigen.

![Der Filterbereich unter der Symbolleiste](../../../../assets/manual/filter-panel/panel.png)

Klicken Sie in der Symbolleiste auf **Filter** (Filter), um ihn zu öffnen oder zu schließen. Das Schließen schaltet die Filter
nicht aus: Die Schaltfläche ist gelb, solange ein Branch-, Autoren- oder Datumsfilter aktiv ist. Ein Nachrichtenfilter allein
ändert ihre Farbe nicht.

| Zeile | Wonach sie filtert |
| --- | --- |
| **Branches** (Zweige) | Nach den gewählten Branches. Klicken Sie bei einem auf **×**, um ihn zu entfernen. Hinzufügen können Sie sie unter [Branches filtern](/de/manual/filter-branches/) |
| **Authors** (Autoren) | Nach den Personen, die die Commits geschrieben haben |
| **Commit date** (Commit-Datum) | Danach, wann die Commits erstellt wurden |
| **Message** (Nachricht) | Nach Text in der ersten Zeile der Nachricht oder dem Anfang eines Hashs (Prüfsumme) |

Ein Commit muss zu jeder Zeile passen. **Reset All** (alles zurücksetzen) löscht alle Filter, auch die Branches.

## Nach Autor filtern

1. Öffnen Sie die Liste **Authors**.
2. Tippen Sie einen Teil eines Namens oder einer E-Mail-Adresse ein, um die Liste zu verkürzen.
3. Klicken Sie auf eine oder mehrere Personen. Angezeigt werden die Commits von jeder dieser Personen.

![Die Liste der Autoren](../../../../assets/manual/filter-panel/authors.png)

Mit **Me** (Ich) fügen Sie sich selbst hinzu. Dafür wird die E-Mail-Adresse aus Ihren Git-Einstellungen verwendet, `user.email`.
Ist sie nicht gesetzt, ist die Schaltfläche nicht verfügbar.

![Die Commits eines Autors, mit gestrichelten Linien über ausgeblendete Commits hinweg](../../../../assets/manual/filter-panel/one-author.png)

Eine gestrichelte Linie bedeutet, dass zwischen zwei Zeilen Commits ausgeblendet sind.

Sie können auch mit der rechten Maustaste auf einen Namen in der Spalte **Author** (Autor) klicken und **Add Author to filter**
(Autor zum Filter hinzufügen) wählen.

![Das Kontextmenü eines Autorennamens](../../../../assets/manual/filter-panel/author-menu.png)

## Nach Datum filtern

Füllen Sie **From** (Von), **To** (Bis) oder beides aus. Wählen Sie Tag und Uhrzeit im Kalender, oder tippen Sie sie ein, zum
Beispiel `2026-12-24` oder `2026-12-24 09:30`. Ohne Uhrzeit beginnt **From** am Anfang des Tages, und **To** endet an seinem
Ende.

![Datum und Uhrzeit wählen](../../../../assets/manual/filter-panel/date.png)

Gemeint ist das Commit-Datum, nicht das Autorendatum. Beide unterscheiden sich, wenn ein Commit später per Rebase (auf neue Basis
setzen), Amend (letzten Commit ändern) oder Cherry-Pick (einzelne Commits übernehmen) neu geschrieben wurde.

Um von einer Zeile aus zu filtern, blenden Sie zuerst die Spalte **Commit Date** (Commit-Datum) unter **View** (Ansicht) in der
Symbolleiste ein. Klicken Sie dann mit der rechten Maustaste auf ein Datum in dieser Spalte, und wählen Sie **Filter from this date** (ab diesem Datum filtern) oder **Filter to this date** (bis zu diesem Datum filtern).

## Nach Nachricht filtern

Tippen Sie einen Teil der ersten Zeile einer Nachricht ein. Groß- und Kleinschreibung spielt keine Rolle. Um einen Commit über
seinen Hash zu finden, tippen Sie mindestens die ersten vier Zeichen ein.

Um Commits zu finden, ohne die anderen auszublenden, verwenden Sie stattdessen **Search** (Suchen) in der Symbolleiste.

## Branches und Tags im Blick behalten

Ein Filter nach Autor oder Nachricht blendet auch die Commits an den Enden Ihrer Branches aus. Aktivieren Sie **Always show badged
commits** (Commits mit Badge immer anzeigen), um jeden Commit zu behalten, der ein Badge für einen Branch, ein
Tag (Markierung) oder HEAD (aktuelle Position) trägt.

![Commits, die wegen ihrer Badges bleiben, abgeblendet dargestellt](../../../../assets/manual/filter-panel/badged.png)

Diese Commits sind abgeblendet, damit Sie weiterhin erkennen, welche wirklich passen. **Opacity** (Deckkraft) legt fest, wie
kräftig sie erscheinen: 60 % oder 40 %. Speedy Git merkt sich beides. Auf die Branch- und Datumsfilter hat es keine Wirkung.

## Commits, die trotz des Filters erscheinen

Springen Sie zu einem Commit, den die Filter ausblenden, etwa mit **HEAD** in der Symbolleiste, erscheint er abgeblendet. Der
Filterbereich zählt solche Commits dann als **revealed commits** (eingeblendete Commits). Klicken Sie auf **Hide** (Ausblenden),
um sie wieder auszublenden, oder ändern Sie einen Filter.
