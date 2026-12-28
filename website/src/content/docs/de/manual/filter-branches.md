---
title: Branches filtern
description: Nur die Branches anzeigen, mit denen Sie arbeiten.
---

Ein viel genutztes Repository (Projektarchiv) kann Hunderte von Branches (Zweigen) haben. Die dritte Auswahlliste in der
Symbolleiste beschränkt den Graphen auf die Branches, die Sie wählen.

![Die Liste mit lokalen Branches und Remote-Branches](../../../../assets/manual/filter-branches/list.png)

## Branches wählen

1. Klicken Sie auf **All Branches** (alle Branches).
2. Tippen Sie einen Teil des Namens ein, um die Liste zu verkürzen.
3. Klicken Sie auf jeden Branch, den Sie sehen möchten. Die Liste bleibt offen, damit Sie mehrere wählen können.
4. Klicken Sie neben die Liste, oder drücken Sie `Esc`, um sie zu schließen.

![Einen Branch in der verkürzten Liste wählen](../../../../assets/manual/filter-branches/chosen.png)

Ein Häkchen kennzeichnet jeden gewählten Branch, ein Sternchen (`*`) den Branch, auf dem Sie sind. Lokale Branches und
Remote-Branches sind getrennte Einträge: `main` liegt auf Ihrem Computer, `origin/main` auf dem Remote (entfernten Repository).

Der Graph zeigt jetzt die gewählten Branches und alle Commits (gespeicherten Stände), die sie enthalten. Zeilen, die nicht dazu
gehören, sind ausgeblendet. Das kann auch Ihre Stashes (beiseitegelegten Änderungen) und Ihre nicht committeten Änderungen
betreffen.

![Der Graph mit nur einem Branch](../../../../assets/manual/filter-branches/one-branch.png)

Solange ein Branch-Filter aktiv ist, ist die Schaltfläche **Filter** (Filter) gelb. Der
[Filterbereich](/de/manual/filter-panel/) zeigt die gewählten Branches, jeden mit einem **×** zum Entfernen.

### Die zwei Befehle ganz oben

| Befehl | Was er tut |
| --- | --- |
| **All Branches** | Entfernt den Branch-Filter |
| **Select all Local Branches** (alle lokalen Branches auswählen) | Fügt jeden Branch hinzu, der auf Ihrem Computer liegt. Schon gewählte Remote-Branches bleiben gewählt |

## Das Badge eines Branches verwenden

Sie können einen Branch auch im Graphen hinzufügen: Klicken Sie mit der rechten Maustaste auf sein Badge, und wählen Sie
**Add branch to filter** (Branch zum Filter hinzufügen). Das fügt den lokalen Branch und den Remote-Branch dieses Namens
zusammen hinzu. Mit **Remove branch from filter** (Branch aus dem Filter entfernen) im selben Menü nehmen Sie sie wieder heraus.

![Add branch to filter im Kontextmenü eines Branches](../../../../assets/manual/filter-branches/badge-menu.png)

## Gut zu wissen

- Der Filter gehört zu diesem Graph-Tab. Er endet, wenn Sie den Tab schließen oder zu einem anderen Repository wechseln.
- Wird ein gewählter Branch gelöscht, verschwindet er von selbst aus dem Filter.
- **HEAD** (aktuelle Position) in der Symbolleiste führt Sie weiterhin zu Ihrem aktuellen Commit. Blendet der Filter diesen
  Commit aus, wird er abgeblendet angezeigt.
