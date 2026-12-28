---
title: Erste Schritte
description: Speedy Git installieren und den ersten Graphen öffnen.
---

Speedy Git zeigt die Historie eines Git-Repositorys (Projektarchivs) als Graphen in VS Code, Grok Build (Cursor) und
anderen kompatiblen Editoren. Diese Seite führt Sie von der Installation bis zu Ihrem ersten Graphen.

![Ein Graph im Editor, unten in der Statusleiste steht Speedy Git](../../../../assets/manual/getting-started/graph.png)

## Installieren

| Editor | Installieren aus |
| --- | --- |
| <span class="vscode-icon"></span>VS Code | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=onlineeric.speedy-git-ext) |
| <span class="cursor-icon"></span>Grok Build (Cursor), <span class="antigravity-icon"></span>Antigravity IDE, Kiro, code-server, Devin Desktop (Windsurf) und andere kompatible Editoren | [Open VSX Registry](https://open-vsx.org/extension/onlineeric/speedy-git-ext) |

Am einfachsten öffnen Sie in Ihrem Editor die Ansicht **Extensions** (Erweiterungen) und suchen nach `Speedy Git`. Git selbst muss
auf Ihrem Computer installiert sein.

## Einen Graphen öffnen

Öffnen Sie zuerst einen Ordner, der ein Git-Repository enthält. Dann haben Sie diese Möglichkeiten:

- Drücken Sie `Ctrl+Shift+G`, auf dem Mac `Cmd+Shift+G`. (`Ctrl` ist die Taste `Strg`.)
- Klicken Sie unten im Fenster in der Statusleiste auf **Speedy Git**.
- Öffnen Sie die Command Palette (Befehlspalette), und führen Sie **Speedy Git: Show Speedy Git** aus.
- Klicken Sie in der Ansicht **Source Control** (Quellcodeverwaltung) neben einem Repository auf das Blitzsymbol,
  **Open in Speedy Git** (In Speedy Git öffnen).

![Die Ansicht Source Control mit dem Blitzsymbol neben dem Namen des Repositorys](../../../../assets/manual/getting-started/source-control.png)

Der Graph öffnet sich in einem Editor-Tab. Ist schon einer offen, führen die ersten drei Wege zu dem Graphen zurück, den Sie
zuletzt verwendet haben. Das Blitzsymbol führt zu einem Graphen dieses Repositorys oder öffnet einen neuen.

:::note
Viele Editoren verwenden `Ctrl+Shift+G` auch für die Ansicht **Source Control**. Um ein anderes Tastenkürzel zu wählen,
öffnen Sie in Ihrem Editor **Keyboard Shortcuts** (Tastenkombinationen), und suchen Sie nach `Speedy Git`.
:::

## Sich zurechtfinden

| Teil | Wofür er da ist |
| --- | --- |
| Die Reihe mit Schaltflächen ganz oben | Auswählen, was angezeigt wird, und alle Bereiche und Einstellungen erreichen. Siehe [Symbolleiste](/de/manual/toolbar/) |
| Jede Zeile | Ein Commit (gespeicherter Stand). Klicken Sie darauf, um zu sehen, [was er geändert hat](/de/manual/commit-details/) |
| Die farbigen Linien | Wie sich Branches (Zweige) trennen und wieder zusammenlaufen |
| Die Badges (kleinen Kennzeichen) vor einer Nachricht | Branches, Tags (Markierungen) und Stashes (beiseitegelegte Änderungen). [Help und News](/de/manual/help-and-news/) erklärt ihre Symbole |
| **Uncommitted Changes** (nicht committete Änderungen), die erste Zeile | Ihre Arbeit, die noch nicht committet ist |

Fast alles, was Sie mit einem Commit, einem Branch oder einem Tag tun können, steht in seinem
[Kontextmenü](/de/manual/right-click-menus/).

Dieses Handbuch beschreibt Speedy Git 6.0.0. Eine neuere Version kann etwas anders aussehen; der
[Changelog](/de/changelog/) führt die Änderungen auf. Wenn etwas nicht funktioniert, hilft die
[Problembehandlung](/de/manual/troubleshooting/).
