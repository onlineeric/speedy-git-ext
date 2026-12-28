---
title: Einen Worktree öffnen
description: Alle Worktrees eines Repositorys sehen und einen in einem eigenen Fenster öffnen.
---

Klicken Sie in der Symbolleiste auf **Worktrees** (Arbeitsverzeichnisse), um alle Ordner dieses Repositorys (Projektarchivs) zu sehen.

![Der Bereich Worktrees über dem Graphen](../../../../assets/manual/worktree-open/panel.png)

Jede Zeile zeigt den Branch (Zweig), den Commit (gespeicherten Stand) und den Ordner. Steht statt eines Branch-Namens **detached**
(losgelöst) dort, ist ein Commit ohne Branch ausgecheckt (Checkout).

| Kennzeichen | Bedeutung |
| --- | --- |
| **MAIN WORKTREE** (Haupt-Worktree) | Der Ordner, in den das Repository geklont oder in dem es erstellt wurde |
| **YOU ARE HERE** (Sie sind hier) | Der Ordner, den dieser Graph zeigt |
| **STALE** (verwaist) | Den Ordner gibt es nicht mehr. Siehe [Worktrees bereinigen](/de/manual/worktree-prune/) |

| Schaltfläche | Was sie tut |
| --- | --- |
| **Open** (Öffnen) | Öffnet den Ordner in einem neuen VS-Code-Fenster |
| **Reveal** (Anzeigen) | Zeigt den Ordner im Dateimanager Ihres Computers |
| **Remove** (Entfernen) | [Entfernt](/de/manual/worktree-remove/) den Worktree. Der Haupt-Worktree und der, in dem Sie sind, lassen sich nicht entfernen |

## Einen aus dem Graphen öffnen

Ist ein Branch in einem Worktree ausgecheckt, der nicht der Haupt-Worktree ist, hat sein Badge eine Umrandung und am Ende das Symbol von
**Worktrees**. Klicken Sie mit der rechten Maustaste auf das Badge, und wählen Sie **Open Worktree in New Window** (Worktree in neuem
Fenster öffnen).

![Open Worktree in New Window im Kontextmenü eines Branches](../../../../assets/manual/worktree-open/menu.png)

Ein Worktree ohne Branch hat ein eigenes Badge mit **detached** und dem Namen seines Ordners. Ein Rechtsklick darauf bietet dieselben
Befehle.

Gehört ein Worktree zu Ihrem Arbeitsbereich, können Sie ihn auch in der [Liste der Repositorys](/de/manual/filter-repositories/) wählen, um
ihn in diesem Graphen zu sehen.
