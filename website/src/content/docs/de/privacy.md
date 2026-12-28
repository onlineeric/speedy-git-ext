---
title: Datenschutz
description: Was die Erweiterung Speedy Git und diese Website erfassen, und wie Sie es abschalten.
---

## Die Erweiterung

### Nutzungsstatistik

Speedy Git erfasst eine anonyme Nutzungsstatistik, um Fehler zu finden und zu entscheiden, was verbessert werden soll. Sie
geht an den Dienst Azure Application Insights von Microsoft und enthält:

- welche Funktionen verwendet werden, ob sie erfolgreich waren oder abgebrochen wurden, und standardisierte Fehlercodes
- wie lange Vorgänge und der Start dauern; die Anzahl der Commits (gespeicherten Stände) nur als groben Bereich
- wie viele Repositorys (Projektarchive) und Ordner offen sind, und ungefähr wie viele Graphen
- den Editor, das Betriebssystem und Speedy Git, jeweils mit Version, und ob der Editor auf Ihrem Computer, im Web oder auf einem entfernten Rechner läuft
- Ihre Auswahl bei einigen Einstellungen von Speedy Git
- die anonymen Geräte- und Sitzungskennungen, die VS Code bereitstellt

Sie enthält niemals:

- Namen und Pfade von Repositorys oder Arbeitsbereichen, oder Adressen von Remotes (entfernten Repositorys)
- die Namen von Branches (Zweigen), Tags (Markierungen), Stashes (beiseitegelegten Änderungen) und Worktrees (Arbeitsverzeichnissen)
- Hashes (Prüfsummen), Nachrichten oder Änderungen von Commits
- Namen, E-Mail-Adressen oder Bilder von Autoren
- Dateinamen, Git-Einstellungen oder Ausgaben von Git
- irgendetwas, das Sie eingeben, zum Beispiel Suchtext

**Zum Abschalten** stellen Sie `speedyGit.telemetry.enabled` in den Einstellungen auf aus, oder Sie schalten die Telemetrie des
ganzen Editors ab. Jeder der beiden Wege beendet die gesamte Erfassung sofort.

**Um zu prüfen, was gesendet wird,** öffnen Sie den Ausgabekanal **Speedy Git Telemetry**, der jedes Ereignis protokolliert.
Editor, Version und Kennungen werden jedem Ereignis erst beim Senden hinzugefügt.
[telemetry.json](https://github.com/onlineeric/speedy-git-ext/blob/main/telemetry.json) führt alle möglichen Ereignisse auf.

### Verbindungen zu anderen Diensten

| Dienst | Wann | Was gesendet wird |
| --- | --- | --- |
| Ihre Git-Remotes | Bei Fetch (Abrufen), Pull (Holen) oder Push (Hochladen), und im Hintergrund, wenn Sie einen Graphen öffnen oder zu ihm zurückkehren | Was Git selbst sendet |
| GitHub | Um Bilder von Autoren zu finden, wenn `origin` auf github.com liegt | Der Name des Repositorys und der Hash eines Commits dieses Autors |
| Gravatar | Um Bilder von Autoren zu finden, die GitHub nicht oder noch nicht geliefert hat | Ein MD5-Hash der E-Mail-Adresse des Autors |

Stellen Sie `speedyGit.avatars.enabled` auf aus, um keine Bilder anzuzeigen. Speedy Git startet dann keine neuen Anfragen dafür.

Die Versionshinweise unter **News** (Neuigkeiten) können GitHub-Bilder von Menschen zeigen, die etwas beigetragen haben. Sie
werden von GitHub geladen, wenn Sie die Hinweise öffnen.

Die Anmeldung bei GitHub ist freiwillig. GitHub bittet Sie dabei um Zugriff auf Ihre Repositorys, auch auf private, weil es
keine kleinere Berechtigung gibt, die dafür funktioniert. Speedy Git sendet die Anmeldung bei jeder Bildanfrage an GitHub und
verwendet sie für nichts anderes.

## Diese Website

Diese Website enthält keinen Analysecode, keine Werbung und keine Formulare. Das gewählte Farbschema wird in Ihrem eigenen
Browser gespeichert.

Die Website wird von Cloudflare gehostet. Um eine Seite auszuliefern, verarbeitet Cloudflare technische Daten wie Ihre
IP-Adresse. Wir erhalten nur Besucherstatistiken als Summen, nichts über einzelne Personen. Siehe die
[Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/).

## Fragen

Fragen Sie in den [GitHub Issues](https://github.com/onlineeric/speedy-git-ext/issues). Issues sind öffentlich, geben Sie
dort also keine persönlichen Daten an.
