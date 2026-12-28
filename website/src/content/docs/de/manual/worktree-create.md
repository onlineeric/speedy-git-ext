---
title: Einen Worktree erstellen
description: An zwei Branches gleichzeitig arbeiten, jeweils in einem eigenen Ordner.
---

Ein Worktree (Arbeitsverzeichnis) ist ein zweiter Ordner desselben Repositorys (Projektarchivs), in dem ein anderer Branch (Zweig)
ausgecheckt ist (Checkout). Sie können dort einen Fehler beheben, während Ihre unfertige Arbeit hier unberührt bleibt.

![Der Dialog Create Worktree](../../../../assets/manual/worktree-create/new-branch.png)

## Einen erstellen

1. Klicken Sie mit der rechten Maustaste auf einen Commit (gespeicherten Stand) oder auf das Badge eines Branches oder Tags
   (Markierung), und wählen Sie **Create worktree…** (Worktree erstellen).
2. Wählen Sie, was im neuen Ordner ausgecheckt werden soll.
3. Prüfen Sie den Ordner, und ändern Sie ihn bei Bedarf.
4. Klicken Sie auf **Create Worktree** (Worktree erstellen). Der Worktree öffnet sich in einem neuen VS-Code-Fenster.

![Create worktree… im Kontextmenü eines Commits](../../../../assets/manual/worktree-create/menu.png)

## Wählen, was ausgecheckt wird

| Auswahl | Was sie tut |
| --- | --- |
| **Use existing branch** (vorhandenen Branch verwenden) | Checkt den lokalen Branch aus, auf den Sie geklickt haben. Nur für lokale Branches |
| **Create a new branch** (neuen Branch erstellen) | Erstellt einen Branch, der dort beginnt. Geben Sie darunter einen neuen Namen ein |
| **Detached HEAD at** (losgelöster HEAD bei) und ein Name | Checkt den Commit ohne Branch aus. Gut, um eine alte Version anzusehen |

Ein Branch kann nur in einem Worktree ausgecheckt sein. Ist Ihrer schon in einem offen, ist **Use existing branch** grau, und **Open the
worktree in new window** (Worktree in neuem Fenster öffnen) bringt Sie dorthin. Git lehnt auch den Branch ab, der in Ihrem Hauptordner
ausgecheckt ist: Wählen Sie dann **Create a new branch**.

## Den Ordner wählen

Normalerweise kommen Worktrees in einen Ordner neben Ihrem Repository, zum Beispiel `my-app.worktrees`. Enthält der Name des Branches
einen Schrägstrich, können Sie zwischen zwei Ordnern wählen:

| Auswahl | Ordner für `feature/checkout-flow` |
| --- | --- |
| **Nested path** (verschachtelter Pfad) | `my-app.worktrees/feature/checkout-flow` |
| **Flatten path** (flacher Pfad) | `my-app.worktrees/feature-checkout-flow` |

![Ein vorhandener Branch und ein flacher Ordner](../../../../assets/manual/worktree-create/existing-branch.png)

Existiert ein vorgeschlagener Ordner schon, hängt Speedy Git eine Zahl an seinen Namen an. Sie können auch einen eigenen Pfad zu einem
Ordner eingeben, den es noch nicht gibt. Wenn Sie danach den Namen des Branches oder die Auswahl zum Auschecken ändern, wird Ihre Eingabe
ersetzt.

Der Dialog führt `git worktree add` aus und zeigt den vollständigen Befehl.

Um eine Auswahl für das nächste Mal zu behalten, klicken Sie auf **Use Flatten path by default** (standardmäßig flachen Pfad verwenden)
oder **Use Nested path by default** (standardmäßig verschachtelten Pfad verwenden). Der Link erscheint nur, wenn Ihre Auswahl von der
gespeicherten abweicht. Um Worktrees woanders abzulegen, ändern Sie `speedyGit.worktree.basePath` in den
[Einstellungen](/de/manual/all-settings/).

## Ihre .env-Dateien kopieren

Ein neuer Worktree enthält nur die Dateien, die Git kennt. Aktivieren Sie **Copy git ignored .env\* files into the new worktree** (von Git
ignorierte .env\*-Dateien in den neuen Worktree kopieren), um Ihre lokalen Einstellungen mitzunehmen, etwa `.env` und `.env.local`. Kopiert
werden nur Dateien auf der obersten Ebene Ihres Repositorys. Gibt es keine, ist das Kästchen grau. Pakete installieren Sie im neuen Ordner
selbst.
