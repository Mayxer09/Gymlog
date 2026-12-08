# GymLog – Training Tracker

Diese Version ist fertig vorbereitet für GitHub Pages und enthält das neue rote GymLog-App-Icon.

## Dateien für GitHub
Lade **alle Dateien aus diesem Ordner direkt in die oberste Ebene (Root) deines Repositorys** hoch:

- `index.html`
- `manifest.webmanifest`
- `sw.js`
- `favicon.png`
- `apple-touch-icon.png`
- `icon-192.png`
- `icon-512.png`
- `icon-1024.png`

`README.md` ist optional, kann aber ebenfalls hochgeladen werden.

## GitHub Pages
1. Repository öffnen.
2. **Settings → Pages**.
3. Bei **Source**: `Deploy from a branch`.
4. Branch: `main`.
5. Ordner: `/ (root)`.
6. **Save**.

Bei deinem Repository `Gymlog` lautet die Adresse anschließend:

`https://mayxer09.github.io/Gymlog/`

## Auf dem iPhone installieren
1. Die GitHub-Pages-Adresse in **Safari** öffnen.
2. Auf **Teilen** tippen.
3. **Zum Home-Bildschirm** auswählen.
4. **Hinzufügen**.

Das rote GymLog-Logo wird als App-Icon verwendet.

## Daten
Trainingsdaten werden lokal im Browser/auf dem Gerät gespeichert. Für Gerätewechsel oder als Sicherheit regelmäßig ein JSON-Backup aus GymLog exportieren.

## Neue Funktionen (Dezember 2026)
- Trainingspläne A/B/C, eigene Pläne und Alternativübungen bei besetzten Geräten.
- Neue Fortschrittsgrafiken mit Datumsabständen und erklärbarem e1RM.
- **Ernährung:** Barcode-Scanner, Open Food Facts, Mahlzeitenfotos, manuelle Einträge, Favoriten und Tagesbilanz.
- **Schritte:** Manuell oder per Apple Kurzbefehle/Zwischenablage aus iPhone Health übertragen.
- **Optionale Foto-KI:** Eigener sicherer Cloudflare-Worker notwendig, nicht automatisch eingeschaltet.

Die genaue Anleitung steht in [ERNAEHRUNG_UND_SCHRITTE.md](ERNAEHRUNG_UND_SCHRITTE.md).

**Vor einem Update:** In GymLog unter *Mehr → JSON Backup* die lokalen Trainingsdaten sichern. Eine App-Aktualisierung verändert die vorhandenen Einträge im Code nicht, ein Geräte-/Browserspeicherverlust kann sie aber löschen.

## Cardio / Laufband
Die Pläne beginnen mit **Laufband (Stufe + Minuten)**, standardmässig 5,5 / 10 Minuten. Im Trainingsprotokoll werden Stufe und Minuten unabhängig von Gewicht und Wiederholungen gespeichert, inklusive eigenem Verlauf.

## Trainingsdauer nachträglich korrigieren
Wenn du GymLog erst nach dem Training beendet hast, kann die angezeigte Dauer zu lang sein. Unter **Verlauf** lässt sich bei jedem abgeschlossenen Training mit dem **Stift ✎** die tatsächlich trainierte Dauer in Minuten (1–600) eintragen. Die Änderung betrifft nur die Dauer; alle Übungen und Sätze bleiben erhalten. Bei Trainingseinheiten über zwei Stunden fragt GymLog beim Abschliessen zusätzlich nach der tatsächlichen Dauer. Beim Aktualisieren auf dem iPhone die Web-App vollständig schliessen und neu öffnen. Vor dem Update empfiehlt sich ein JSON-Backup.
