---
title: Suche
description: Commits nach Nachricht, Autor, Hash, Branch oder Tag finden.
---

Die Suche markiert die Commits (gespeicherten Stände), die zu Ihren Wörtern passen, und springt zwischen ihnen. Anders als ein
[Filter](/de/manual/filter-panel/) blendet sie die übrigen Commits nicht aus.

![Zwei Commits, die beide Wörter enthalten](../../../../assets/manual/search/words.png)

## Einen Commit finden

1. Klicken Sie in der Symbolleiste auf **Search** (Suchen), oder drücken Sie `Ctrl+F` (`Cmd+F` auf dem Mac).
2. Tippen Sie ein oder mehrere Wörter ein. Passende Commits werden hervorgehoben, und eine Anzahl wie **1 of 2** (1 von 2) erscheint.
3. Mit **Next (F3)** (Weiter) oder **Prev (Shift+F3)** (Zurück) springen Sie zwischen ihnen und öffnen ihre Details. Die Tasten
   funktionieren ebenso.
4. Klicken Sie auf **Close (Esc)** (Schließen), oder drücken Sie im Suchfeld `Esc`, wenn Sie fertig sind.

## Was durchsucht wird

| Teil | Was passt |
| --- | --- |
| Nachricht | Die erste Zeile |
| Autor | Der Name oder die E-Mail-Adresse |
| Hash (Prüfsumme) | Der Anfang des Hashs, mindestens 4 Zeichen |
| Branches (Zweige), Tags (Markierungen) und Stashes (beiseitegelegte Änderungen) | Die Namen in den Badges |

Jedes Wort muss irgendwo beim Commit vorkommen, in beliebiger Reihenfolge und in einem beliebigen Teil. `alice newsletter` findet zum
Beispiel die Commits von Alice über den Newsletter. Groß- und Kleinschreibung spielt keine Rolle.

Um Wörter zu finden, die direkt nebeneinanderstehen, setzen Sie sie in Anführungszeichen: `"address form"`.

![Eine Suche nach einer genauen Wortfolge](../../../../assets/manual/search/phrase.png)

## Wenn ein Commit nicht gefunden wird

- Die Suche betrachtet nur geladene Commits. Der Bereich nennt ihre Anzahl, zum Beispiel **No results in 1000 loaded commits** (keine
  Ergebnisse in 1000 geladenen Commits). Scrollen Sie nach unten, um mehr zu laden.
- Commits, die ein Filter ausblendet, werden nicht durchsucht.
- Tags oder Remote-Branches (Zweige im entfernten Repository), die in den Einstellungen ausgeblendet sind, werden nicht gefunden.
