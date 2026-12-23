# Famulus: Dein KI-Kollege mit Gedächtnis

<a href="https://beloor.github.io/famulus/">
<picture>
  <source media="(max-width: 600px)" srcset="https://raw.githubusercontent.com/BeLoor/famulus/main/docs/assets/famulus-demo-hochkant.gif">
  <img src="https://raw.githubusercontent.com/BeLoor/famulus/main/docs/assets/famulus-demo.gif" width="100%" alt="Animation: Ein Geschenk wird ausgepackt, heraus kommt der Roboter Famulus. Danach erzählst Du dem Assistenten an einem Montag von einer Wanderreise im Allgäu mit Hund Bruno. Er legt dazu eine Notiz in Deinem Ordner an. Drei Wochen später, in einem neuen Gespräch, weiß er noch, dass die Unterkunft fehlt und Bruno mitkommt.">
</picture>
</a>

Ein Famulus war früher der Gehilfe einer Gelehrten oder eines Gelehrten. Dieser hier ist ein KI-Assistent, der sich merkt, was Ihr besprochen habt.

Normale KI-Chats fangen jedes Mal bei null an. Famulus nicht: Er arbeitet in einem Ordner auf Deinem Rechner, schreibt dort Notizen und liest sie beim nächsten Mal wieder. Du siehst alles, was er sich merkt, und kannst es jederzeit ändern.

🎁 **Du hast Famulus geschenkt bekommen?** [Pack ihn hier selbst aus.](https://beloor.github.io/famulus/) Tipp dafür auf die Animation oder auf diesen Link. Das geht auch am Handy.

> **Zum Einrichten: Öffne diese Seite am Laptop oder PC**, nicht am Handy: `github.com/BeLoor/famulus`. Du brauchst hier kein Konto und musst Dich nirgends anmelden.

**Für wen:** für alle, die einen Laptop oder PC haben. Du musst nichts von Technik verstehen und nirgends Befehle tippen.

**Wie lange:** Sind Obsidian und Dein KI-Werkzeug schon installiert, dauert es etwa zehn Minuten. Musst Du beides erst installieren, plane 20 bis 30 Minuten ein.

## Was Du brauchst

| Was | Wofür | Kosten |
|---|---|---|
| Der Ordner, den Du gleich herunterlädst | Anleitung und Gedächtnis des Assistenten | kostenlos |
| [Obsidian](https://obsidian.md/download) | Notiz-Programm, in dem Du alles lesen und ändern kannst | kostenlos |
| Ein KI-Werkzeug, das auf einen Ordner zugreifen darf | Der Assistent selbst | je nach Weg, siehe Schritt 3 |

Lass diese Seite während der Einrichtung offen. Klickst Du auf einen Link, kommst Du mit "Zurück" wieder hierher.

## Einrichtung in drei Schritten

### 1. Ordner laden

1. Lade den Ordner als ZIP-Datei: [Download](https://github.com/BeLoor/famulus/archive/refs/heads/main.zip). Alternativ oben auf dieser Seite den grünen Knopf **Code** anklicken, dann **Download ZIP**. Die Datei heißt `famulus-main.zip` und liegt danach in Deinem Ordner **Downloads**.
2. Entpacke die Datei. Windows: Rechtsklick auf die ZIP-Datei, dann **Alle extrahieren**. Mac: Doppelklick.
3. Du hast jetzt einen Ordner namens `famulus-main`. Unter Windows steckt er manchmal in einem zweiten Ordner gleichen Namens. Der richtige ist der, in dem Du die Dateien **AGENTS**, **README** und **Start** siehst. Öffne diese Dateien jetzt nicht per Doppelklick.
4. Verschiebe den Ordner an einen festen Platz, zum Beispiel in **Dokumente** (Ordner anklicken, ausschneiden, in Dokumente einfügen). Wenn Du ihn umbenennen willst, etwa in `Mein Assistent`, dann jetzt. Später finden die Programme ihn sonst nicht wieder.

### 2. In Obsidian öffnen

Obsidian ist ein kostenloses Notiz-Programm. Einen Ordner voller Notizen nennt es "Vault" (Tresor).

1. Installiere [Obsidian](https://obsidian.md/download) und starte es.
2. Klicke neben **Open folder as vault** (deutsch: "Ordner als Vault öffnen") auf **Open**.
3. Wähle Deinen Ordner aus und bestätige.
4. Öffne links die Notiz **Start** (nicht START-PROMPT). Du musst dort nichts tun. Hier erscheinen gleich Deine Themen. Lass Obsidian offen.

### 3. Im KI-Werkzeug öffnen und loslegen

**Erst das Werkzeug wählen.** Stand Dezember 2026, Knöpfe und Preise ändern sich. Heißt etwas bei Dir anders, such nach dem ähnlichsten Begriff.

| Weg | Kosten | Nimm ihn, wenn ... |
|---|---|---|
| A: Claude-App, Reiter "Code" | Bezahl-Abo von Claude nötig (Pro oder höher) | Du für Claude schon bezahlst |
| B: ChatGPT-App mit Codex | Laut Anbieter auch im kostenlosen Konto, wird nach und nach freigeschaltet | Du ChatGPT nutzt |
| C: Google Antigravity | Kostenlos mit Google-Konto, begrenzte Menge pro Woche | Du weder A noch B hast |
| D: nur eine Chat-App | kostenlos | A bis C bei Dir nicht gehen |

Für Weg A wurde diese Vorlage zuerst gebaut. Die Wege B und C sind nach den Anleitungen der Hersteller beschrieben und nicht selbst ausprobiert.

**Dann den Ordner dort öffnen** (Wege A bis C unten) **und diesen einen Satz schreiben:**

```
Lies die Datei START-PROMPT.md und führe das Erstgespräch mit mir.
```

Der Assistent stellt Dir fünf kurze Fragen, legt Deine ersten Notizen an und nennt Dir seine wichtigsten Regeln. Fragt er zwischendurch nach einer Erlaubnis (englisch meist **Allow** oder **Yes**), stimme zu. Es geht um Dateien in Deinem Ordner und um das Nachsehen des heutigen Datums.

**Daran erkennst Du, dass es geklappt hat:** In Obsidian stehen auf der Seite **Start** Links zu Deinen Themen, und in der Notiz **AGENTS** steht unter "Wer ich bin" Dein Name. Lief das Gespräch, aber in Obsidian ist nichts neu, dann warst Du in einem Chat ohne Ordner. Öffne den Ordner wie unten beschrieben und schreib den Satz noch einmal.

#### Weg A: Claude-App

1. Lade die Claude-App für [Mac](https://claude.ai/claude-code/desktop-download?platform=mac) oder [Windows](https://claude.ai/claude-code/desktop-download?platform=win), installiere sie und melde Dich mit Deinem Claude-Konto an.
2. Klicke oben in der Seitenleiste auf den Reiter **Code** (nicht "Chat").
3. Klicke beim Eingabefeld auf die Ordner-Auswahl, dann auf **Open folder…**, und wähle Deinen Ordner.
4. Schreib den Satz von oben in das Eingabefeld.

#### Weg B: ChatGPT-App mit Codex

Codex ist der Teil von ChatGPT, der in einem Ordner arbeiten darf.

1. Installiere die ChatGPT-App für den Computer. Den Download-Knopf findest Du auf der [Seite des Herstellers](https://learn.chatgpt.com/docs/app). Melde Dich mit Deinem ChatGPT-Konto an.
2. Wähle bei **Choose a project or folder** Deinen Ordner.
3. Stelle in der Auswahl der Produkte **Codex** ein.
4. Schreib den Satz von oben in das Eingabefeld.

Findest Du Codex nicht, ist es für Dein Konto noch nicht freigeschaltet. Nimm dann Weg C oder D.

#### Weg C: Google Antigravity

Antigravity ist ein Programm von Google, eigentlich für Leute, die programmieren. Die Oberfläche ist englisch. Für unseren Zweck brauchst Du davon nur das Eingabefeld.

1. Lade die App von [antigravity.google/download](https://antigravity.google/download), installiere sie und melde Dich mit Deinem Google-Konto an.
2. Klicke links auf **New Project** (das Ordner-Symbol mit Pluszeichen).
3. Klicke auf **Add Folder**, wähle Deinen Ordner und bestätige mit **Create**.
4. Schreib den Satz von oben in das Eingabefeld.

#### Weg D: nur eine Chat-App

Du nutzt eine KI nur im Browser oder auf dem Handy? Dann geht es mit etwas Handarbeit trotzdem. Schritt 1 und 2 machst Du genauso. Statt Schritt 3 kopierst Du einen fertigen Text in Deine Chat-App, und der Assistent gibt Dir Notizen aus, die Du in Obsidian einfügst. Die Anleitung steht in [CHAT-VARIANTE.md](CHAT-VARIANTE.md).

## Beim nächsten Mal

Öffne Dein KI-Werkzeug. Die meisten merken sich den Ordner. Sonst wählst Du ihn wieder aus wie bei der Einrichtung. Beginne ein neues Gespräch und schreib einfach, was Du brauchst. Dein Assistent liest zuerst seine Anleitung und sein Gedächtnis und weiß, wer Du bist und woran Ihr arbeitet.

Drei Dinge helfen:

- **Jeden Tag ein neues Gespräch.** Sehr lange Gespräche werden ungenau. Was wichtig ist, steht ohnehin in den Notizen.
- **"Merk Dir das."** So landet eine Sache sicher im Gedächtnis.
- **Sag, was Dich stört.** Der Assistent trägt Deine Korrektur als Regel in seine Anleitung ein.

## Fünf Ideen für die erste Woche

| Idee | So fängst Du an |
|---|---|
| Reise planen | "Ich will im Mai eine Woche wandern. Stell mir Fragen und leg einen Reiseplan an." |
| Rezepte sammeln | "Ich diktiere Dir drei Lieblingsrezepte. Leg für jedes eine Notiz an." |
| Bewerbung vorbereiten | "Hier ist eine Stellenanzeige. Was sollte ich über die Firma wissen, und welche Fragen kommen im Gespräch?" |
| Haustier-Notizen | "Leg eine Seite für meinen Hund an: Impfungen, Futter, Tierarzttermine." |
| Leseliste | "Führe eine Leseliste für mich. Ich nenne Dir Bücher, Du notierst, warum sie mich interessieren." |

## Deine Daten

- Deine Notizen liegen in Deinem Ordner auf Deinem Rechner. Liegt Dein Dokumente-Ordner in OneDrive oder iCloud, liegen sie auch dort.
- Was der Assistent liest, wird zur Verarbeitung an den Anbieter des KI-Werkzeugs übertragen.
- Schau einmal in die Einstellungen Deines KI-Werkzeugs, Bereich Datenschutz. Dort lässt sich meist abschalten, dass Deine Gespräche zum Training der KI verwendet werden.
- Passwörter, PINs und Bankdaten gehören nicht in diesen Ordner. Der Assistent hat die Regel, so etwas nicht zu speichern.
- Kopiere den Ordner ab und zu auf einen USB-Stick oder eine zweite Festplatte. Das ist Deine Sicherung.

## Wenn etwas hakt

| Problem | Lösung |
|---|---|
| Das Gespräch lief, aber in Obsidian ist nichts neu | Du warst in einem Chat ohne Ordner. Öffne den Ordner wie in Weg A bis C und schreib den Satz noch einmal. |
| Der Assistent kennt Dich in einem neuen Gespräch nicht | Prüfe, ob der richtige Ordner geöffnet ist. Schreib dann: "Lies AGENTS.md und MEMORY.md." |
| Er sagt, er könne keine Dateien anlegen | Erlaube ihm das Bearbeiten, wenn er danach fragt. Hat er gar keinen Ordner, nutze Weg D. |
| Er fragt bei jeder Datei um Erlaubnis | Such in Deinem KI-Werkzeug die Einstellung, die das Bearbeiten von Dateien dauerhaft erlaubt. In der Claude-App heißt sie **Accept edits**. |
| In Obsidian fehlen neue Notizen | Sie erscheinen nach wenigen Sekunden von selbst. Sonst Obsidian einmal schließen und öffnen. |
| Er hält sich nicht an eine Regel | Sag es ihm und verweise auf die Anleitung: "Lies Abschnitt 3 in AGENTS.md noch einmal." |

## Was im Ordner liegt

| Datei oder Ordner | Inhalt |
|---|---|
| `AGENTS.md` | Die Anleitung für den Assistenten. Du darfst sie ändern |
| `MEMORY.md` | Sein Gedächtnis-Verzeichnis: eine Zeile pro Erinnerung |
| `START-PROMPT.md` | Der Ablauf für das Erstgespräch |
| `Start.md` | Deine Startseite in Obsidian |
| `CHAT-VARIANTE.md` | Anleitung für Chat-Apps ohne Ordnerzugriff |
| `CLAUDE.md` | Kleine Hilfsdatei, damit die Claude-App Anleitung und Gedächtnis von selbst lädt |
| `00 Inbox` bis `99 Meta` | Die Ablage für Deine Notizen |

## Lizenz

Die Texte stehen unter [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de). Du darfst sie weitergeben und anpassen, wenn Du die Quelle nennst. Deine eigenen Notizen gehören Dir allein.
