---
title: Der Graph
description: Zeilen, Linien, Badges und Spalten des Commit-Graphen lesen.
---

Der Graph zeigt die Historie Ihres Repositorys (Projektarchivs), das Neueste zuerst. Jede Zeile ist ein Commit (gespeicherter
Stand), und die farbigen Linien zeigen, wo sich Branches (Zweige) trennen und wieder vereinen.

![Der Commit-Graph](../../../../assets/manual/graph/overview.png)

## Die Linien lesen

| Sie sehen | Das bedeutet |
| --- | --- |
| Gefüllter Punkt | Ein Commit |
| Ring | Ein Merge (Zusammenführung): ein Commit mit zwei oder mehr Eltern-Commits |
| Größerer Punkt | HEAD (aktuelle Position), der Commit, den Sie ausgecheckt haben (Checkout) |
| Gestrichelter Ring ganz oben | Ihre nicht committeten Änderungen |
| Gestrichelte Linie | Ein Filter blendet Commits zwischen zwei Zeilen aus. Die kurze unter Ihren nicht committeten Änderungen führt zu HEAD |

Die Badges (kleinen Kennzeichen) vor einer Nachricht sind Branches, Tags (Markierungen) und Stashes (beiseitegelegte Änderungen).
[Help und News](/de/manual/help-and-news/) erklärt ihre Symbole. Passen nicht alle hin, stehen die übrigen hinter einem Badge mit
**+** und einer Zahl: Klicken Sie darauf, um sie zu sehen.

Halten Sie die Maus über ein Badge, um mehr zu erfahren, etwa welche Remotes (entfernten Repositorys) den Branch haben oder wie die
Nachricht eines Tags lautet.

## Sehen, wohin ein Commit gehört

Halten Sie die Maus über einen Punkt. Der Tooltip listet alle Branches, Tags und Stashes auf, die den Commit enthalten, und zeigt,
ob HEAD ihn enthält. Er nennt auch die Worktrees (Arbeitsverzeichnisse), in denen der Commit ausgecheckt ist, und die Links in der
ersten Zeile seiner Nachricht.

![Der Tooltip eines Commits mit den Branches, dem Tag und dem Stash, die ihn enthalten](../../../../assets/manual/graph/tooltip.png)

## Im Graphen navigieren

| Ziel | So geht es |
| --- | --- |
| Die [Details](/de/manual/commit-details/) eines Commits öffnen | Klicken Sie auf seine Zeile |
| Zum nächsten oder vorherigen Commit gehen | Drücken Sie `↓` oder `↑` |
| Zum ausgecheckten Commit gehen | Klicken Sie in der Symbolleiste auf **HEAD** |
| Ältere Commits laden | Scrollen Sie nach unten |
| Das Repository neu einlesen | Drücken Sie `R` |

Findet ein Filter bei mehreren Ladevorgängen hintereinander nichts, nennt eine Zeile unter dem Graphen, wie viele Commits übersprungen wurden. Klicken
Sie dort auf **Load more commits** (mehr Commits laden), um weiter zurück zu suchen.

## Mehrere Commits auswählen

Halten Sie `Ctrl` (`Cmd` auf dem Mac) gedrückt und klicken Sie, um einzelne Commits hinzuzufügen, oder halten Sie `Shift` gedrückt
und klicken Sie, um einen Bereich auszuwählen. Klicken Sie dann mit der rechten Maustaste auf einen davon, um sie zu
[vergleichen](/de/manual/compare/) oder per Cherry-Pick (einzelne Commits übernehmen) zu kopieren.

![Drei ausgewählte Commits](../../../../assets/manual/graph/selection.png)

## Die Spalten wählen

Klicken Sie in der Symbolleiste auf **View** (Ansicht), um Spalten einzublenden, auszublenden und umzuordnen. **Graph** (Graph) steht
immer an erster Stelle.

Zwei Spalten sind anfangs ausgeblendet:

- **Commit Date** (Commit-Datum) zeigt, wann ein Commit erstellt wurde. **Author Date** (Autorendatum) zeigt, wann die Änderung
  ursprünglich geschrieben wurde. Beide unterscheiden sich nach einem Rebase (auf neue Basis setzen), einem Amend (letzten Commit
  ändern) oder einem Cherry-Pick.
- **Signature** (Signatur) zeigt, ob Sie der [Signatur](/de/manual/signatures/) eines Commits vertrauen können. Im Graphen heißt die
  Spalte **Sig**.

![Der Graph mit der Spalte Commit Date](../../../../assets/manual/graph/commit-date.png)

Ziehen Sie die Linie zwischen zwei Spaltennamen, um eine Breite zu ändern. Ein Doppelklick passt sie an den Inhalt an. Speedy Git
merkt sich die Spalten für jedes Repository.

Das Zahnrad neben einer Datumsspalte öffnet die Einstellung für das Datumsformat. Das Zahnrad neben **Author** (Autor) öffnet die
Einstellungen für die [Bilder der Autoren](/de/manual/avatars/) und verschwindet, sobald Sie sich bei GitHub angemeldet haben.
