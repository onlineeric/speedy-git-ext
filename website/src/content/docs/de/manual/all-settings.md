---
title: Alle Einstellungen
description: Jede Einstellung von Speedy Git mit ihrem Standardwert.
---

Klicken Sie in der Symbolleiste auf **Settings** (Einstellungen), um die Einstellungen Ihres Editors zu öffnen, schon auf Speedy Git beschränkt.
Änderungen wirken sofort.

![Die Einstellungen von Speedy Git im Editor](../../../../assets/manual/all-settings/settings.png)

Wie bei anderen Einstellungen können Sie **User** (Benutzer) für alle Ihre Projekte oder **Workspace** (Arbeitsbereich) für das geöffnete wählen.

## Graph

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| `speedyGit.batchCommitSize` | Wie viele Commits (gespeicherte Stände) auf einmal geladen werden, von 1 bis 10000. Eine kleinere Zahl öffnet den Graphen schneller. Eine größere lädt beim Scrollen seltener nach | `500` |
| `speedyGit.overScan` | Wie viele Zeilen über und unter den sichtbaren vorbereitet werden, von 0 bis 200. Erhöhen Sie den Wert, wenn Sie bei schnellem Scrollen leere Zeilen sehen | `20` |
| `speedyGit.graphColors` | Die Farben der Linien und Badges als Hex-Codes. Sie werden der Reihe nach verwendet und beginnen dann von vorn | 10 Farben |
| `speedyGit.showRemoteBranches` | Zeigt die Badges von Remote-Branches (Zweigen im entfernten Repository) | Ein |
| `speedyGit.showTags` | Zeigt die Badges von Tags (Markierungen) | Ein |

## Datumsangaben

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| `speedyGit.dateFormat` | Wie Datumsangaben im Graphen aussehen. Siehe die nächste Tabelle | `relative` |
| `speedyGit.dateFormatCustom` | Ihr eigenes Format, verwendet, wenn `dateFormat` auf `custom` steht. Ist es ungültig, erscheinen Datumsangaben wie bei `relative` | Leer |

| Wert | Beispiel |
| --- | --- |
| `relative` | 3h ago |
| `absolute` | 2026-05-18 14:32 |
| `absolute-date` | 2026-05-18 |
| `system` | Das Format Ihres Betriebssystems |
| `custom` | `MMM d, yyyy` zeigt May 18, 2026 |

Ein eigenes Format verwendet die [Platzhalter von date-fns](https://date-fns.org/docs/format).

## Symbolleiste und Statusleiste

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| `speedyGit.toolbar.showLabels` | Zeigt den Text unter den Schaltflächen der [Symbolleiste](/de/manual/toolbar/) | Ein |
| `speedyGit.toolbar.showRemoteButton` | Zeigt die Schaltfläche **Remote** (entferntes Repository) | Ein |
| `speedyGit.statusBarText` | Was die Schaltfläche in der Statusleiste zeigt: `iconAndText` (Symbol und Text) oder nur `icon` (Symbol) | `iconAndText` |

## Autoren und Links

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| `speedyGit.avatars.enabled` | Zeigt [Bilder der Autoren](/de/manual/avatars/) | Ein |
| `speedyGit.avatars.refreshDays` | Wie viele Tage ein Bild aufbewahrt wird, bevor Speedy Git erneut fragt, von 1 bis 365 | `30` |
| `speedyGit.autolinks.remoteProvider.enabled` | Macht aus Verweisen auf GitHub und GitLab [Links](/de/manual/autolinks/) | Ein |
| `speedyGit.autolinks.custom` | Ihre eigenen Linkregeln | Leer |

Eine Linkregel sieht in `settings.json` so aus:

```json
"speedyGit.autolinks.custom": [
  { "prefix": "TASK-", "url": "https://jira.example.com/browse/TASK-<num>" }
]
```

## Worktrees

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| `speedyGit.worktree.basePath` | Der Ordner für [neue Worktrees](/de/manual/worktree-create/) (Arbeitsverzeichnisse). `${repoName}` steht für den Namen des Repositorys (Projektarchivs) | `../${repoName}.worktrees` |
| `speedyGit.worktree.folderNameStyle` | Der Ordner für einen Branch (Zweig) wie `feat/x`: `nested` ergibt `feat/x`, `flat` ergibt `feat-x` | `nested` |

## Git und Datenschutz

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| `speedyGit.git.timeoutSeconds` | Wie viele Sekunden ein Git-Befehl laufen darf. Der kleinste Wert ist 15, und `0` bedeutet kein Limit | `60` |
| `speedyGit.telemetry.enabled` | Sendet anonyme Nutzungsstatistiken. Sie werden nur gesendet, wenn auch die Telemetrie-Einstellung Ihres Editors es erlaubt. Siehe [Datenschutz](/de/privacy/) | Ein |

Die Spalten des Graphen stehen nicht in dieser Liste. Wählen Sie sie in den [Ansichtseinstellungen](/de/manual/view-settings/).
