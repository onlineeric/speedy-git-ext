---
title: Problembehandlung
description: Antworten auf häufige Probleme mit Speedy Git.
---

## Der Graph

### Einige Commits fehlen

Der Graph ist wahrscheinlich gefiltert. Die Branch-Liste links in der Symbolleiste zeigt **All Branches** (alle Branches), wenn alle Branches
(Zweige) angezeigt werden. Eine gelbe Schaltfläche **Filter** (Filter) bedeutet, dass ein Branch-, Autoren- oder Datumsfilter aktiv ist. Öffnen
Sie den [Filterbereich](/de/manual/filter-panel/), und klicken Sie auf **Reset All** (alles zurücksetzen).

Auch ein Nachrichtenfilter blendet Commits (gespeicherte Stände) aus, färbt die Schaltfläche aber nicht gelb.

### Neue Commits von anderen erscheinen nicht

Klicken Sie in der Symbolleiste auf **Fetch** (Abrufen). Speedy Git führt auch von selbst einen Fetch aus, sagt aber nichts, wenn er fehlschlägt.
Nach einem Klick zeigt es den Grund. Braucht Git ein Passwort, führen Sie einmal `git fetch` in einem Terminal aus, damit Git Sie danach fragen und
es sich merken kann.

### Ich sehe beim Scrollen leere Zeilen

Erhöhen Sie `speedyGit.overScan` in [den Einstellungen](/de/manual/all-settings/).

### Eine Spalte ist zu schmal oder fehlt

Klicken Sie in der Symbolleiste auf **View** (Ansicht). Aktivieren Sie die Spalte, oder klicken Sie auf **Reset column widths to defaults**
(Spaltenbreiten auf Standard zurücksetzen).

### Autoren haben Initialen statt Bilder

Speedy Git hat kein Bild gefunden oder noch nicht gefragt. Siehe [Avatare](/de/manual/avatars/).

## Befehle

### Ein Befehl ist grau oder fehlt

| Was Sie sehen | Warum |
| --- | --- |
| Die meisten Befehle sind grau | Ein Merge (Zusammenführung), Rebase (auf neue Basis setzen), Cherry-Pick (einzelne Commits übernehmen) oder Revert (Rückgängigmachen) wartet auf Sie. [Setzen Sie ihn fort, oder brechen Sie ihn ab](/de/manual/resolve-conflicts/) |
| **Fetch** ist deaktiviert | Das Repository (Projektarchiv) hat kein [Remote](/de/manual/manage-remotes/) (entferntes Repository), oder es wird noch etwas geladen. Halten Sie die Maus über die Schaltfläche, um mehr zu sehen |
| **Drop Commit** (Commit entfernen) fehlt | Der Commit liegt nicht auf Ihrem Branch, oder nach ihm kommt ein Merge. Ein Merge und der allererste Commit lassen sich nicht entfernen. Siehe [Commit entfernen](/de/manual/drop/) |
| **Pull Branch** (Branch pullen) fehlt | Einen Pull (Holen und Zusammenführen) können Sie nur für den ausgecheckten Branch (Checkout) ausführen. Für einen anderen verwenden Sie [Fast-forward](/de/manual/fast-forward/) (Vorspulen) |
| **Amend** (Ändern) und **Reword** (Umformulieren) lassen sich bei einem [Fixup](/de/manual/fixup/) (Korrektur) nicht wählen | Ihr Git ist älter als 2.32. Prüfen Sie es mit `git --version` |

### Ein Git-Befehl bricht nach einer Minute ab

Speedy Git beendet jeden Befehl, der länger als 60 Sekunden dauert. Erhöhen Sie bei einem sehr großen Repository oder langsamen Hooks
(automatischen Skripten) das [Zeitlimit für Git-Befehle](/de/manual/view-settings/#zeitlimit-für-git-befehle).

### Mein Push wird abgelehnt

Jemand anderes hat gepusht (hochgeladen), oder Sie haben die Historie umgeschrieben. Siehe
[Wenn der Push abgelehnt wird](/de/manual/push/#wenn-der-push-abgelehnt-wird).

### Ein Rebase oder Cherry-Pick hat angehalten, aber es gibt keine Schaltfläche Continue

Das kann in einem verknüpften Worktree (Arbeitsverzeichnis) oder einem Submodul (submodule) vorkommen. Korrigieren und stagen (vormerken) Sie die
Dateien, und führen Sie dann in einem Terminal in diesem Ordner `git rebase --continue` oder `git cherry-pick --continue` aus. Um zum vorherigen
Stand zurückzukehren, verwenden Sie `--abort` statt `--continue`.

### Ich habe einen Commit verloren

Er ist mit ziemlicher Sicherheit noch da. Siehe [Einen Commit zurückholen](/de/manual/reset/#einen-commit-zurückholen).

## Der Editor

### Ctrl+Shift+G öffnet etwas anderes

Viele Editoren verwenden dieselben Tasten für **Source Control** (Quellcodeverwaltung). Öffnen Sie in Ihrem Editor **Keyboard Shortcuts**
(Tastenkombinationen), suchen Sie nach `Speedy Git`, und wählen Sie andere Tasten.

### Ich möchte sehen, was Git gemeldet hat

Öffnen Sie in Ihrem Editor die Ansicht **Output** (Ausgabe), und wählen Sie in ihrer Liste **Speedy Git**. Sie zeigt die fehlgeschlagenen
Git-Befehle und deren Ausgabe.

## Immer noch nicht gelöst?

[Bitten Sie um Hilfe](/de/support/). Die Seite sagt auch, was in einen Bericht gehört.
