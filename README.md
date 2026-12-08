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

## Trainingsbibliothek & Geräteeinstellungen (Dezember 2026)
- **74 bebilderte Übungen**: eigener einheitlicher SVG-Stil, in GymLog offline verfügbar. Jede Anleitung zeigt Hauptmuskeln, weitere beteiligte Muskeln und einen kurzen Ausführungshinweis. Die Skizzen sind schematisch und ersetzen keine persönliche Technik-Einweisung.
- **RIR-Eingabe entfernt**: Im laufenden Training gibt es stattdessen pro Übung ein Textfeld **Geräte-Einstellung / Notiz** für z.B. Sitzstufe 4, Lehne 2, Griffposition. Beim nächsten Training mit derselben Übung und Ausführung wird die letzte Notiz vorbefüllt. Alte RIR-Werte bleiben in bestehenden JSON-Backups gespeichert, werden aber nicht mehr angezeigt.
- **Einseitig/beidseitig**: Bei Kraftübungen innerhalb der laufenden Übung zwischen **Beidseitig** und **Einseitig (Links/Rechts)** wählen. Die Links-/Rechts-Variante erfasst Wiederholungen getrennt; der Gewichts-Eintrag bezieht sich auf das Trainingsgewicht für die gewählte Übung. Bei bereits abgeschlossenen Sätzen ist der Modus gesperrt. Beim Wechsel vor dem Abschluss werden nur die Wiederholungen zurückgesetzt, die Gewichte bleiben.
- **Keine doppelten Rudern-/Bein-Varianten** für neue Trainings: Frühere Namen wie „Rudern einarmig“ und „Beinstrecker einbeinig“ erscheinen nicht mehr zusätzlich im Übungsauswahldialog. Alte Übungen und Trainingsverläufe bleiben vollständig in der lokalen Datenbank erhalten; bei bestehenden Plänen werden die Namen auf die Grundübung umgestellt und die einseitige Ausführung aktiviert.
- **Fortschritt**: Beidseitige und einseitige Ausführung können gefiltert werden. Für einseitige Übungen wird die niedrigere der beiden Wiederholungszahlen als konservative Grundlage für e1RM verwendet; das Trainingsvolumen zählt beide Seiten.
- **CSV-Export**: enthält Ausführung und Gerätenotizen anstelle der bisherigen RIR-Spalte. Das JSON-Backup behält den vollständigen Datenbestand bei.

Für die Sicherheit deiner bisherigen lokalen Trainingsdaten **vor einem App-Update ein JSON-Backup exportieren**. Die neue Funktionalität ändert keine historischen Satz- oder Gewichtsangaben. Die Designfarben werden mit diesem Update nicht verändert.

### Entwicklungsprüfung
Auf dem Computer mit Node.js: `node tests/exercise-catalog.test.js`. Ein vollständiger Test der iPhone-Home-Screen-Web-App mit deinen lokalen Daten muss noch separat erfolgen.

## Design: Performance Dark Red (Dezember 2026)
Variante **Performance Dark** mit **roten Akzenten**:
- Anthrazitfarbenes, neutrales Dark-Theme statt dunkelroter Flächen
- Rote aktive Tabs, Buttons, Kennzahlen und Marker an den Übungsillustrationen
- Klare Karten, kontrastreichere Eingabefelder, abgerundete Bedienelemente und mobil optimierte Navigation
- Passende iOS-/PWA-Statusleistenfarbe und neue Offline-Cachedatei

Das Design wird zentral über `gym-theme-performance-red.css` eingebunden. Die bestehenden Trainings- und Ernährungsdaten, die Datenbankschlüssel und die JavaScript-Trainingsfunktionen werden durch diesen visuellen Wechsel nicht zurückgesetzt.

**Hinweis:** Die Startseite kann wegen iOS-Offline-Caches erst nach vollständigem Schliessen und Neustarten der Home-Screen-App aktualisiert erscheinen. Bitte wie üblich zuerst ein JSON-Backup erstellen.

## Übungsbilder, Kategorien und eigene Fotos (Dezember 2026)
- **74 Übungen** inklusive weiterer Bizeps-, Trizeps-, Schulter-, Brust-, Rücken-, Bein-, Bauch- und Cardio-Varianten. Die neuen Maschinenzeichnungen sind im gleichen anthrazit-roten SVG-Design gehalten, ohne externe Bilderdienste.
- **Kategorienfilter:** beim Hinzufügen im Training, bei der Übungsverwaltung und in der bebilderten Planbibliothek. Zusätzlich kannst du nach Übungsnamen oder Muskelgruppen suchen.
- **Eigene Übungen** unter *Mehr → Übungsbibliothek → Neue Übung* oder während eines Trainings über *Neue Übung erstellen*: Name, Kategorie (z.B. Bizeps, Trizeps, Beine), Haupt-/Nebenmuskeln, Ausführungshinweis und eigenes Foto hinterlegen.
- **Foto direkt vom iPhone:** Das Feld „Eigenes Übungsbild“ öffnet die Kamera oder die Fotomediathek. Bilder werden auf höchstens 900 px verkleinert und als JPEG gespeichert; maximal 12 MB Quelldatei. Du kannst dein Bild auch später austauschen oder entfernen.
- **Auch bestehende Übungen:** Über **ⓘ Ausführung** bei einer Übung ein eigenes Foto hinterlegen, das die Standard-SVG ersetzt. Die App zeigt das Bild in Übungsübersicht, Auswahl und Trainingskarte.
- **Speicherung:** Fotos verbleiben lokal in der bisherigen IndexedDB; eigene Bilder, Kategorien und Trainingsdaten sind gemeinsam im **JSON-Backup** enthalten. Beim Gerätewechsel das Backup importieren. Viele Fotos erhöhen die Backupgrösse. Fotos werden nicht automatisch auf GitHub oder einen Server hochgeladen.
- Einmalige Bibliothekserweiterung über den Marker `exerciseLibraryV3`; bestehende Übungen, Gewichte, Trainingseinträge und Gerätenotizen bleiben erhalten. Kein erneuter Import nötig.
- **iPhone-Test:** Nach erfolgreichem GitHub-Pages-Deployment GymLog vollständig schliessen und neu öffnen. Vor dem ersten Test ein JSON-Backup exportieren. Kamera- und Home-Screen-PWA-Funktionalität sind auf einem echten iPhone zu überprüfen.

## Einheitliche Übungen und Kategorien (Dezember 2026)
- **Alle Standardbilder sind einheitliche, geschlechtsneutrale, rot-anthrazitfarbene SVG-Strichfiguren**, keine wechselnden Fotos von Männern oder Frauen. Nur ein *selbst ausgewähltes* Übungsfoto ersetzt bei dieser Übung die Zeichnung.
- **75 eindeutige Standardübungen** inklusive Bankdrücken Langhantel, Schrägbankdrücken Langhantel, Butterflymaschine, Bizepsmaschine, Rotary Torso und Rudern Maschine.
- **Doppelte Bezeichnungen** werden beim ersten Start zusammengeführt: z.B. Rudern/einarmiges Rudern → Rudern Maschine, Butterfly/Butterfly (gestreckte Arme) → Butterflymaschine, Bizepscurls Maschine → Bizepsmaschine, Seitliche Bauchmaschine → Rotary Torso, Schrägbankdrücken Hanteln → Schrägbankdrücken Kurzhanteln und Laufband (Stufe/Minuten) → Laufband.
- **Wichtig:** Alte Übungs-IDs, historische Trainingssätze und Gerätenotizen werden nicht gelöscht. Falls mehrere Übungs-IDs existieren, bleiben ältere Einträge erhalten und erscheinen in den zusammengefassten Fortschrittsstatistiken. Eigene Fotos und Bildlinks alter Einträge werden beim Zusammenführen übernommen, soweit das neue Übungsbild noch nicht individuell belegt ist.
- **Trainingspläne A/B/C**: fehlende Standardübungen werden einmalig ergänzt, identische Planpositionen entfernt und **Laufband** (Stufe/Minuten) genau einmal an die erste Position gesetzt. Der Einseitig-Modus von Rudern im Plan B bleibt wählbar.
- **Kategorien durchblättern:** In Übungsauswahl, Übungsverwaltung und bebilderter Bibliothek kannst du per antippbaren Reitern zwischen **Alle**, Brust, Rücken, Schultern, Bizeps, Trizeps, Beine, Bauch, Cardio und Sonstiges wechseln. Die Textsuche bleibt erhalten.
- **Sicherheitskopie:** Vor dem Update unter *Mehr → JSON Backup* einen Export erstellen. Die neue App nutzt eine einmalige Migration `exerciseLibraryV4`; die eigentlichen Trainingseinträge werden dabei nicht überschrieben.

Die Korrektur wurde als JavaScript-/Migrationstest überprüft. Ein realer iPhone-Test mit deinem lokalen Verlauf ist noch erforderlich.

## Abgeschlossene Trainings im Verlauf korrigieren (Dezember 2026)
Unter **Verlauf → Bearbeiten** kannst du jetzt auch ältere Trainingseinheiten nachträglich korrigieren, statt nur die Dauer zu ändern:
- Trainingsdauer in Minuten, Trainingsnotiz und Gerätenotizen
- Übung im Training austauschen, zusätzliche Übung nachtragen oder eine fehlerhaft erfasste Übung entfernen
- Sätze hinzufügen oder entfernen sowie Gewichte und Wiederholungen korrigieren (beidseitig oder links/rechts getrennt)
- Cardio: **Stufe und Minuten** bearbeiten

Der Editor verwendet **eine Kopie des gespeicherten Trainings**. Erst «Änderungen speichern» schreibt die korrigierte Einheit in die bestehende lokale Datenbank. Mit «Abbrechen» bleibt der bisherige Eintrag unverändert. Vor dem erstmaligen Test empfiehlt sich ein JSON-Backup. Beim Speichern wird die Fortschrittsanzeige aus den angepassten Sätzen erzeugt. Bereits gespeicherte PR-Markierungen an veränderten Sätzen werden entfernt; der PR-Zähler wird um die entfernten Markierungen angepasst.

**Navigation:** Das bestehende Performance-Dark-Red-Design bleibt unverändert. Alternative Menüführungen können separat getestet und nach einer Entscheidung umgesetzt werden.

**Prüfung:** `node tests/history-editor.test.js` sowie die bisherigen Katalogtests. Ein manueller Test in Safari/Home-Screen auf dem iPhone ist weiterhin notwendig.
