---
title: Remotes verwalten
description: Die Remotes eines Repositorys hinzufügen, ändern und entfernen.
---

Ein Remote (entferntes Repository) ist eine weitere Kopie Ihres Repositorys (Projektarchivs), meist auf einem Server wie GitHub. Die meisten
Repositorys haben eines namens `origin`. Ein zweites brauchen Sie zum Beispiel, wenn Sie mit einem Fork (einer eigenen Kopie auf dem Server)
arbeiten.

![Der Dialog Manage Remotes mit zwei Remotes](../../../../assets/manual/manage-remotes/list.png)

Klicken Sie in der Symbolleiste auf **Remote** (entferntes Repository), um die Liste zu öffnen. Fehlt die Schaltfläche, klicken Sie in der
Symbolleiste mit der rechten Maustaste auf **View** (Ansicht) oder **Help** (Hilfe), und wählen Sie **Show Remote Button** (Schaltfläche Remote
einblenden).

## Ein Remote hinzufügen

1. Klicken Sie auf **Add Remote...** (Remote hinzufügen).
2. Füllen Sie die Felder **Name** (Name) und **URL** (Adresse) aus. Die URL ist die Adresse, die Sie für `git clone` verwenden würden.
3. Klicken Sie auf **Add** (Hinzufügen).

![Ein Remote mit dem Namen bob hinzufügen](../../../../assets/manual/manage-remotes/add.png)

Speedy Git führt für das neue Remote sofort einen Fetch (Abrufen) aus, und seine Branches (Zweige) erscheinen im Graphen als `bob/main` und so
weiter. Erscheinen sie nicht, prüfen Sie die URL, und klicken Sie dann auf [Fetch](/de/manual/fetch/), um zu sehen, was Git meldet.

## Die Adresse ändern

1. Klicken Sie neben dem Remote auf **Edit** (Bearbeiten).
2. Ändern Sie die **URL**, und klicken Sie auf **Save** (Speichern).

![Die URL eines Remotes bearbeiten](../../../../assets/manual/manage-remotes/edit.png)

Der Name lässt sich hier nicht ändern. Um ein Remote umzubenennen, verwenden Sie in einem Terminal `git remote rename <old> <new>`.

## Ein Remote entfernen

Klicken Sie auf **Remove** (Entfernen), und bestätigen Sie.

![Die Rückfrage, bevor ein Remote entfernt wird](../../../../assets/manual/manage-remotes/remove.png)

Das entfernt das Remote und seine Branches aus dem Graphen. Ihre lokalen Branches und deren Commits (gespeicherten Stände) bleiben, sind aber nicht
mehr mit diesem Remote verbunden. Der Server selbst bleibt unberührt.

## Welches Remote wird verwendet?

Bei [Push Branch](/de/manual/push/) (Branch pushen) können Sie wählen; vorgegeben ist `origin`. Die Befehle für [Tags](/de/manual/tags/)
(Markierungen) und der [Fast-forward](/de/manual/fast-forward/) (Vorspulen) über ein lokales Badge verwenden immer `origin`. Gibt es kein
`origin`, tritt der alphabetisch erste Name an seine Stelle. [Pull Branch](/de/manual/pull/) (Branch pullen) verwendet den Upstream (zugeordneten
Remote-Branch) des Branches.
