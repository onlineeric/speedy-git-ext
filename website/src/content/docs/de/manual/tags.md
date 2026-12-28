---
title: Tags
description: Tags erstellen, pushen und löschen.
---

Ein Tag (Markierung) gibt einem Commit (gespeicherten Stand) einen Namen, der dort bleibt, zum Beispiel `v1.2.0` für ein Release.

## Ein Tag erstellen

1. Klicken Sie mit der rechten Maustaste auf einen Commit, und wählen Sie **Create Tag Here...** (Tag hier erstellen).
2. Geben Sie einen Namen ein.
3. Geben Sie eine Nachricht ein, wenn Sie eine möchten.
4. Lassen Sie **Also push to remote** (auch zum Remote pushen) aktiviert, um das Tag auch an das Remote (entfernte Repository) zu senden.
5. Klicken Sie auf **Create Tag** (Tag erstellen).

![Der Dialog Create Tag](../../../../assets/manual/tags/create.png)

| Mit | Erhalten Sie |
| --- | --- |
| Einer Nachricht | Ein *annotated* Tag (kommentiertes Tag), das sich auch merkt, wer es wann erstellt hat. Das ist für ein Release üblich |
| Keiner Nachricht | Ein *lightweight* Tag (einfaches Tag), das nur ein Name ist |

Halten Sie die Maus über das Badge eines Tags, um seine Nachricht zu lesen.

**Force** (Erzwingen) ersetzt ein Tag mit demselben Namen auf dem Remote. Beachten Sie die Warnung unter
[Ein Tag pushen](#ein-tag-pushen). Schlägt der Push (Hochladen) fehl, existiert das neue Tag trotzdem auf Ihrem Computer.

## Ein Tag pushen

Ein früher erstelltes Tag bleibt auf Ihrem Computer, bis Sie es pushen. Klicken Sie mit der rechten Maustaste auf sein Badge, wählen Sie
**Push Tag** (Tag pushen), und klicken Sie auf **Push** (Pushen).

![Der Dialog Push Tag](../../../../assets/manual/tags/push.png)

Hat das Remote schon ein Tag mit diesem Namen auf einem anderen Commit, schlägt der Push fehl. Aktivieren Sie **Force**, um das Tag auf dem
Remote zu ersetzen.

:::caution
Andere verwenden das alte Tag vielleicht schon, und Git aktualisiert es bei ihnen nicht.
:::

Hat Ihr Repository (Projektarchiv) mehrere Remotes, gehen Tags an `origin` oder, wenn es kein `origin`
gibt, an das alphabetisch erste Remote.

## Ein Tag löschen

Klicken Sie mit der rechten Maustaste auf das Badge des Tags, und wählen Sie **Delete Tag** (Tag löschen). **Also delete from remote** (auch
auf dem Remote löschen) ist anfangs aktiviert: Deaktivieren Sie es, um das Tag nur auf Ihrem Computer zu löschen.

![Der Dialog Delete Tag](../../../../assets/manual/tags/delete.png)

Das Löschen eines Tags löscht nicht den Commit.

## Was Sie sonst noch mit einem Tag tun können

- Es in Ihren Branch (Zweig) [mergen](/de/manual/merge/) (zusammenführen)
- Es [in einem eigenen Ordner öffnen](/de/manual/worktree-create/)
- Es mit einem anderen Tag [vergleichen](/de/manual/compare/), etwa um zu sehen, was sich zwischen zwei Releases geändert hat
