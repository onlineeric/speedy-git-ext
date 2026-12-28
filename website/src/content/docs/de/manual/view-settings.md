---
title: Ansichtseinstellungen
description: Die Spalten des Graphen wählen und festlegen, wie lange Git-Befehle laufen dürfen.
---

Die Schaltfläche **View** (Ansicht) in der Symbolleiste öffnet die Einstellungen, die Sie beim Betrachten des Graphen vielleicht ändern
möchten. Sie können auch auf das Zahnrad in der Kopfzeile der Spalte **Author** (Autor) klicken. Das Zahnrad verschwindet, sobald Sie sich
[bei GitHub anmelden](/de/manual/avatars/#bei-github-anmelden).

![Der Tab View im Dialog Settings](../../../../assets/manual/view-settings/view.png)

## Spalten

| Ziel | So geht es |
| --- | --- |
| Eine Spalte ein- oder ausblenden | Verwenden Sie das Kästchen daneben |
| Eine Spalte verschieben | Ziehen Sie am Griff links daneben |
| Die Breite ändern | Ziehen Sie im Graphen am Rand der Spaltenüberschrift. Ein Doppelklick auf den Rand passt sie an den Inhalt an |
| Alle Änderungen der Breite rückgängig machen | Klicken Sie auf **Reset column widths to defaults** (Spaltenbreiten auf Standard zurücksetzen) |

**Graph** (Graph) wird immer angezeigt und steht immer an erster Stelle. **Author Date** (Autorendatum) sagt, wann eine Änderung ursprünglich
geschrieben wurde. **Commit Date** (Commit-Datum) sagt, wann der Commit (gespeicherte Stand) erstellt wurde, zum Beispiel durch einen späteren
Rebase (auf neue Basis setzen).

Die Spalte **Signature** (Signatur) prüft jeden Commit, den sie zeigt. In einem großen Repository (Projektarchiv) kann das den Computer längere Zeit
auslasten. Blenden Sie sie deshalb nur ein, wenn Sie sie brauchen. Siehe [Signaturen](/de/manual/signatures/).

Speedy Git merkt sich die Spalten für jedes Repository.

Auf der rechten Seite dieses Tabs geht es um die Bilder der Autoren. Siehe [Avatare](/de/manual/avatars/). Der Tab **AutoLinks** (automatische
Links) ist unter [Automatische Links](/de/manual/autolinks/) beschrieben.

## Zeitlimit für Git-Befehle

![Der Tab Git mit einer noch nicht gespeicherten Änderung](../../../../assets/manual/view-settings/git.png)

Speedy Git beendet jeden Git-Befehl, der länger als 60 Sekunden läuft. Haben Sie ein sehr großes Repository oder Hooks (automatische Skripte),
die lange dauern, erhöhen Sie die Zahl auf dem Tab **Git**. Der kleinste Wert ist 15. Bei `0` werden Befehle nie beendet, aber einer, der hängt,
läuft dann, bis Sie das Fenster neu laden.

## Ihre Änderungen speichern

Kästchen wirken sofort. Texte und Zahlen auf den Tabs **AutoLinks** und **Git** müssen gespeichert werden:

- Ein Punkt auf einem Tab und eine Zeile am unteren Rand zeigen, was noch nicht gespeichert ist.
- **Save** (Speichern) und **Save and Close** (Speichern und schließen) behalten die Änderungen. **Discard and Close** (Verwerfen und
  schließen) verwirft sie.
- Bis dahin schließen weder `Esc` noch ein Klick außerhalb den Dialog.

Alles andere, was Sie ändern können, steht unter [Alle Einstellungen](/de/manual/all-settings/).
