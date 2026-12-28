---
title: Repositorys filtern
description: Den Graphen auf ein anderes Repository im offenen Ordner umschalten.
---

Enthält der geöffnete Ordner mehrere Git-Repositorys (Projektarchive), wählt die erste Auswahlliste in der Symbolleiste, welches
davon der Graph zeigt.

![Die Liste der Repositorys](../../../../assets/manual/filter-repositories/list.png)

## Zu einem anderen Repository wechseln

1. Klicken Sie auf die erste Auswahlliste. Sie zeigt den Namen des aktuellen Repositorys.
2. Ist die Liste lang, tippen Sie einen Teil des Namens ein, um sie zu verkürzen.
3. Klicken Sie auf ein Repository.

Der Graph zeigt jetzt dieses Repository, und der Editor-Tab übernimmt seinen Namen.

![Der Graph nach dem Wechsel zu einem anderen Repository](../../../../assets/manual/filter-repositories/switched.png)

Mit der Tastatur: Drücken Sie im Textfeld `Tab`, bewegen Sie sich mit `↑` und `↓`, und drücken Sie `Enter`.

:::note
Beim Wechsel werden die Filter für Branches (Zweige), Autoren, Datum und Nachricht, die Suche und der Vergleich gelöscht, weil
sie zum vorherigen Repository gehören.
:::

## Wenn die Auswahlliste fehlt

Die Auswahlliste erscheint nur, wenn es mindestens zwei Repositorys gibt. Speedy Git zeigt die Repositorys, die Ihr Editor
gefunden hat. Sie stehen auch in der Ansicht **Source Control** (Quellcodeverwaltung). Fehlt dort eines:

- Öffnen Sie seinen Ordner im Editor, oder fügen Sie ihn mit **File > Add Folder to Workspace...** (Datei > Ordner zum
  Arbeitsbereich hinzufügen) hinzu.
- Liegt es tiefer im offenen Ordner, erhöhen Sie die Editor-Einstellung `git.repositoryScanMaxDepth`.

Ihr Editor kann auch Submodule (submodules) als Repositorys aufführen. Wählen Sie hier eines, wird es für sich allein gezeigt.
Um zwischen einem Repository und seinen Submodulen zu wechseln, verwenden Sie die
[zweite Auswahlliste](/de/manual/filter-submodules/).

## Zwei Repositorys gleichzeitig sehen

Jeder Graph-Tab hat sein eigenes Repository. Klicken Sie in der Symbolleiste auf **New Tab** (Neuer Tab), und wählen Sie dort
ein anderes Repository. Siehe [Mehrere Graph-Tabs](/de/manual/graph-tabs/).
