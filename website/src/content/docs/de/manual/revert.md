---
title: Revert
description: Einen Commit mit einem neuen Commit rückgängig machen, ohne die Historie umzuschreiben.
---

Ein Revert (Rückgängigmachen) erstellt einen neuen Commit (gespeicherten Stand), der das Gegenteil eines alten tut. Die Historie bleibt, wie
sie ist. Deshalb ist das der sichere Weg, einen Commit rückgängig zu machen, den andere schon haben.

![Der Dialog Revert Commit](../../../../assets/manual/revert/dialog.png)

## Einen Commit rückgängig machen

1. Klicken Sie mit der rechten Maustaste auf den Commit, und wählen Sie **Revert Commit** (Commit rückgängig machen).
2. Wählen Sie einen Modus.
3. Klicken Sie auf **Revert** (Rückgängig machen).

| Modus | Was er tut |
| --- | --- |
| **Commit now** (jetzt committen) | Erstellt den Commit sofort, mit der üblichen Nachricht von Git |
| **Stage only** (nur stagen) | Stagt die umgekehrten Änderungen (merkt sie vor), damit Sie sie bearbeiten und selbst committen können |
| **Edit message** (Nachricht bearbeiten) | Lässt Sie zuerst die Nachricht ändern |

![Die Nachricht eines Reverts bearbeiten](../../../../assets/manual/revert/message.png)

Für **Commit now** und **Edit message** darf nichts gestagt sein. Committen oder unstagen Sie Ihre Dateien zuerst.

Nach **Stage only** können andere Befehle grau sein, bis Sie committen. Um den Revert zu verwerfen, klicken Sie mit der rechten Maustaste auf
einen Commit, und wählen Sie **Abort Revert** (Revert abbrechen). Speedy Git merkt sich den Modus, bis Sie den Graphen schließen.

## Einen Merge rückgängig machen

Wählen Sie, zu welchem Eltern-Commit des Merges (Zusammenführung) Sie zurückkehren möchten. Meist ist das **Parent 1** (Eltern-Commit 1), der
Branch (Zweig), in den gemergt wurde. **Revert** ist grau, bis Sie wählen.

![Den Haupt-Eltern-Commit eines Merges wählen](../../../../assets/manual/revert/merge.png)

:::note
Nachdem Sie einen Merge rückgängig gemacht haben, behandelt Git den gemergten Branch weiterhin als gemergt. Möchten Sie seine Änderungen
später zurück, machen Sie den Revert rückgängig.
:::

Passen die Änderungen nicht mehr, hält Git an, und Sie müssen [die Konflikte lösen](/de/manual/resolve-conflicts/).

Möchten Sie einen Commit zurücknehmen, den nur Sie haben, hinterlässt [Drop](/de/manual/drop/) (Entfernen) oder [Reset](/de/manual/reset/)
(Zurücksetzen) eine sauberere Historie.
