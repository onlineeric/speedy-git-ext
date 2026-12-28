---
title: Vergleichen
description: Die Unterschiede zwischen zwei beliebigen Commits, Branches, Tags oder Ihren eigenen Dateien sehen.
---

Der Vergleich zeigt, welche Dateien sich zwischen zwei Punkten Ihrer Historie unterscheiden: zwischen zwei Branches (Zweigen), einem
Tag (Markierung) und einem Commit (gespeicherten Stand) oder Ihren nicht committeten Dateien und einem davon.

![Die Änderungen auf einem Branch, seit er von main abgezweigt ist](../../../../assets/manual/compare/result.png)

## Zwei Punkte vergleichen

1. Klicken Sie in der Symbolleiste auf **Compare** (Vergleichen).
2. Öffnen Sie die Liste **Base** (Basis), und wählen Sie den Ausgangspunkt, zum Beispiel `main`. Tippen Sie einen Teil des Namens ein,
   um die Liste zu verkürzen.
3. Öffnen Sie die Liste **Target** (Ziel), und wählen Sie, womit verglichen werden soll.
4. Klicken Sie auf **Compare**.

Die geänderten Dateien erscheinen im Detailbereich. Klicken Sie auf eine Datei, um ihren Diff (Unterschied) zu öffnen, oder über den
Dateien auf **Open Changes** (Änderungen öffnen), um alle in einem Tab zu sehen. Im Graphen kennzeichnet ein **B** die Basis und ein
**T** das Ziel.

![Die Liste dessen, was Sie vergleichen können](../../../../assets/manual/compare/list.png)

Neben Branches und Tags bieten die Listen:

| Eintrag | Was es ist |
| --- | --- |
| **Working Tree** (Arbeitsdateien) | Ihre Dateien, wie sie jetzt sind, mit den nicht committeten Änderungen. Neue Dateien, die Git noch nicht verfolgt, sind nicht dabei. Das Ergebnis aktualisiert sich von selbst, wenn Sie eine Datei speichern |
| **HEAD** (aktuelle Position) | Der Commit, den Sie ausgecheckt haben (Checkout) |
| Einträge mit **recent** (kürzlich) | Was Sie zuvor verglichen haben |
| Alles andere, was Sie eintippen | Ein Hash (Prüfsumme) oder ein Ausdruck, den Git versteht, etwa `HEAD~3` |

## 2-dot oder 3-dot wählen

| Auswahl | Was sie zeigt |
| --- | --- |
| **2-dot** (zwei Punkte) | Jeden Unterschied zwischen Basis und Ziel |
| **3-dot** (drei Punkte) | Nur was das Ziel geändert hat, seit sich beide getrennt haben. Ein Pull Request zeigt dasselbe |

Speedy Git beginnt bei zwei Branches oder Tags mit **3-dot**, bei allem anderen mit **2-dot**. Für **Working Tree** ist **3-dot** nicht
verfügbar. Haben beide keinen gemeinsamen Vorfahren, erhalten Sie das Ergebnis von **2-dot**, und ein Hinweis sagt das.

![Base, Target und die Wahl zwischen 2-dot und 3-dot](../../../../assets/manual/compare/panel.png)

Die Pfeile zwischen den Listen vertauschen die beiden Seiten. **Reset** (Zurücksetzen) leert den Bereich und das Ergebnis.

## Vom Graphen aus vergleichen

1. Klicken Sie mit der rechten Maustaste auf einen Commit, einen Branch, ein Tag oder **Uncommitted Changes** (nicht committete
   Änderungen), und wählen Sie **Set as Compare Base** (als Vergleichsbasis festlegen).
2. Klicken Sie mit der rechten Maustaste auf ein anderes Element, und wählen Sie **Compare with Base** (mit Basis vergleichen).

![Compare with Base im Kontextmenü eines Branches](../../../../assets/manual/compare/menu.png)

Sie können auch mit `Ctrl` oder `Shift` mehrere Commits auswählen, mit der rechten Maustaste auf einen davon klicken und
**Compare these commits** (diese Commits vergleichen) wählen. Das vergleicht den ältesten mit dem neuesten.

Stashes (beiseitegelegte Änderungen) lassen sich nicht vergleichen.
