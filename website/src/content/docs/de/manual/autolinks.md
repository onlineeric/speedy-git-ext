---
title: Automatische Links
description: Issue-Nummern und Ticketnummern in Commit-Nachrichten in Links verwandeln.
---

Erwähnt eine Commit-Nachricht (Nachricht eines gespeicherten Stands) ein Issue oder ein Ticket, etwa `#42` oder `TASK-130`, kann Speedy Git
daraus einen Link machen. Ein Klick darauf öffnet die Seite in Ihrem Browser.

![Ticketnummern als Links in der Commit-Liste](../../../../assets/manual/autolinks/links.png)

Die Links funktionieren in der Commit-Liste und im [Detailbereich](/de/manual/commit-details/). Auch der Tooltip eines Commits führt sie auf.

## GitHub und GitLab

Diese Links funktionieren von selbst, wenn das Remote (entfernte Repository) des Repositorys (Projektarchivs) auf github.com oder gitlab.com liegt.

| In der Nachricht | Auf GitHub | Auf GitLab |
| --- | --- | --- |
| `#123` | Issue oder Pull Request | Issue |
| `GH-123` | Issue oder Pull Request | Kein Link |
| `!123` | Kein Link | Merge Request |
| `owner/repo#123` | Dasselbe in einem anderen Repository | Ein Issue in einem anderen Projekt. `group/project!123` ist dort ein Merge Request |

Gibt es mehrere Remotes, verwendet Speedy Git `upstream` und sonst `origin`. Für andere Server fügt es keine Links hinzu, weil es nicht wissen
kann, wohin sie führen sollen. Fügen Sie dafür eigene hinzu.

Um diese Links auszuschalten, klicken Sie in der Symbolleiste auf **View** (Ansicht), öffnen Sie den Tab **AutoLinks** (automatische Links), und
deaktivieren Sie **GitHub and GitLab references** (Verweise auf GitHub und GitLab).

## Eigene hinzufügen

![Eine Regel für BUG- auf dem Tab AutoLinks hinzufügen](../../../../assets/manual/autolinks/add.png)

1. Klicken Sie in der Symbolleiste auf **View**, und öffnen Sie den Tab **AutoLinks**.
2. Klicken Sie auf **Add autolink** (automatischen Link hinzufügen).
3. Geben Sie den Text vor der Nummer ein, zum Beispiel `BUG-`.
4. Geben Sie die Adresse eines Tickets ein, mit `<num>` anstelle der Nummer, zum Beispiel `https://bugs.example.com/view?id=<num>`.
5. Klicken Sie auf **Save** (Speichern). Um eine Regel zu entfernen, klicken Sie daneben auf **×**, und speichern Sie noch einmal.

| Detail | Wie es funktioniert |
| --- | --- |
| **Ignore case** (Groß-/Kleinschreibung ignorieren) | `BUG-` verlinkt auch `bug-7` und `Bug-7`. Deaktivieren Sie es, damit nur dieselbe Schreibweise passt |
| Ein Leerzeichen vor der Nummer | Setzen Sie den Text in doppelte Anführungszeichen: `"Bug "` verlinkt `Bug 7` |
| Zwei Regeln für denselben Text | Dasselbe Präfix lässt sich nicht zweimal speichern. Ihre eigenen Regeln gehen GitHub und GitLab vor |
| Text in Backticks | Wird nie verlinkt, weil er Code ist |

Die Regeln stehen in der Einstellung `speedyGit.autolinks.custom`. Sie hat dasselbe Format wie `gitlens.autolinks` von GitLens, sodass Sie eine
Liste von dort kopieren können. In dieser Einstellung können Sie einer Regel auch `"alphanumeric": true` hinzufügen, für Tickets, die neben Ziffern
auch Buchstaben verwenden.
