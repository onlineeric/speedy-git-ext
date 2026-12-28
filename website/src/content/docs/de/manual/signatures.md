---
title: Signaturen
description: Prüfen, wer einen Commit wirklich erstellt hat, und warum eine Signatur möglicherweise nicht verifiziert ist.
---

Ein signierter Commit (gespeicherter Stand) beweist, wer ihn erstellt hat und dass ihn seitdem niemand geändert hat. Speedy Git prüft
Signaturen mit Git auf Ihrem Computer und mit den Schlüsseln, denen Sie vertrauen. Es fragt weder GitHub noch einen anderen Server.

![Die Spalte Signature rechts im Graphen](../../../../assets/manual/signatures/column.png)

## Die Spalte Signature einblenden

1. Klicken Sie in der Symbolleiste auf **View** (Ansicht).
2. Aktivieren Sie **Signature** (Signatur), und schließen Sie den Dialog.

Im Graphen heißt die Spalte **Sig**. Sie zeigt ein Symbol pro Commit:

| Symbol | Bedeutung |
| --- | --- |
| Grün | Verifiziert: eine gültige Signatur von jemandem, dem Sie vertrauen |
| Rot | Ungültige Signatur: Sie passt nicht zum Commit |
| Gelb | Signiert, aber Git auf Ihrem Computer kann es nicht bestätigen |
| Drehender Kreis | Wird noch geprüft |
| Leer | Nicht signiert |

:::note
Die Prüfung der Signaturen läuft im Hintergrund und kann in einem großen Repository (Projektarchiv) viel Rechenzeit brauchen. Blenden Sie
die Spalte aus, wenn Ihr Computer langsam wird.
:::

Die Farben stammen aus dem Farbschema Ihres Editors.

## Eine einzelne Signatur lesen

Klicken Sie auf einen Commit. Der [Detailbereich](/de/manual/commit-details/) zeigt das Ergebnis, ob es eine **GPG**- oder
**SSH**-Signatur ist, und, falls bekannt, wer mit welchem Schlüssel signiert hat.

![Ein Commit, signiert mit einem Schlüssel, der nicht in der Liste der zugelassenen Unterzeichner steht](../../../../assets/manual/signatures/unknown.png)

| Beschriftung | Was zu tun ist |
| --- | --- |
| **Verified** (Verifiziert) | Nichts. Sie können dem Commit vertrauen |
| **Bad Signature** (Ungültige Signatur) | Vertrauen Sie ihm nicht. Der Commit wurde vielleicht nach dem Signieren geändert |
| **Signed, signer not in your allowedSignersFile** (Unterzeichner nicht in Ihrer Datei der zugelassenen Unterzeichner) | Fügen Sie den SSH-Schlüssel des Unterzeichners zu Ihrer Datei der zugelassenen Unterzeichner hinzu |
| **Signed, signer's public key not in your keyring** (öffentlicher Schlüssel nicht in Ihrem Schlüsselbund) | Importieren Sie den GPG-Schlüssel des Unterzeichners |
| **Signed, signer's public key not trusted** (öffentlicher Schlüssel nicht vertrauenswürdig) | Teilen Sie GPG mit, dass Sie dem Schlüssel vertrauen |
| **Signed, expired or revoked** (abgelaufen oder widerrufen) | Die Signatur oder ihr Schlüssel ist nicht mehr gültig. Fragen Sie beim Unterzeichner nach |
| **Signed, not verified locally** (lokal nicht verifiziert) | Git konnte nicht entscheiden. Bei SSH ist meist keine Datei der zugelassenen Unterzeichner festgelegt |
| **No signature** (Keine Signatur) | Der Commit ist nicht signiert |

## SSH-Signaturen verifizieren

Git braucht eine Datei, die aufführt, wessen Schlüsseln Sie vertrauen. Schreiben Sie für jede Person eine Zeile mit E-Mail-Adresse und
öffentlichem Schlüssel:

```text
alice@example.com ssh-ed25519 AAAA…
```

Teilen Sie Git dann mit, wo die Datei liegt:

```bash
git config --global gpg.ssh.allowedSignersFile ~/.ssh/allowed_signers
```

## GPG-Signaturen verifizieren

Importieren Sie den öffentlichen Schlüssel des Unterzeichners, und legen Sie fest, wie sehr Sie ihm vertrauen:

```bash
gpg --import alice.gpg
gpg --edit-key alice@example.com trust
```

Das Symbol **ⓘ** neben einer Signatur und in der Kopfzeile der Spalte öffnet eine ausführlichere Anleitung in Ihrem Editor.

## Warum GitHub etwas anderes sagen kann

GitHub vertraut den Schlüsseln, die Personen in ihre Konten hochladen. Ihr Computer vertraut nur den Schlüsseln, die Sie hinzugefügt
haben. Ein Commit kann deshalb auf GitHub **Verified** sein und in Speedy Git nicht, bis Sie den Schlüssel hinzufügen.
