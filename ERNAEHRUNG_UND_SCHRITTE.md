# Ernährung und Schritte in GymLog (iPhone)

## Aktuelle Funktionen
Die App enthält den Bereich **Ernährung** mit Tagesbilanz, Kalorien, Protein, Kohlenhydraten, Fett und Schritten.
- **Barcode**: Kamera scannen (oder Ziffern eintippen), Produkt über Open Food Facts nachschlagen, Portionsmenge ändern und speichern.
- **Foto**: Mit der iPhone-Kamera aufnehmen; die Mahlzeit danach manuell erfassen. KI-Schätzung ist nur verfügbar, sobald ein privater Backend-Endpunkt eingerichtet ist.
- **Favoriten**: Eigene Mahlzeiten wiederverwenden. Die Menge lässt sich bei jeder Verwendung ändern.
- **Schritte**: Manuell oder aus der iPhone-Zwischenablage; optional URL-Import über `#gymsteps=6420&date=2026-12-01`.
- **Backup**: Das bestehende GymLog-JSON-Backup enthält nun auch Mahlzeiten, Fotos, Favoriten, Tagesziele und Schritte.

**Datenspeicherung:** Wie zuvor im Browser (IndexedDB). Löschen von Safari-/PWA-Websitedaten kann die Einträge löschen. Regelmässig JSON-Backups exportieren und sorgfältig aufbewahren. Fotos werden verkleinert und in den lokalen Datensatz übernommen. Backups können dadurch gross werden und enthalten persönliche Ernährungsdaten.

## Barcode-Kamera
Die Barcode-Erkennung verwendet [html5-qrcode](https://github.com/mebjas/html5-qrcode) (Version 2.3.8), das bei Bedarf über das CDN geladen wird. Daher funktioniert die Kameraerkennung beim erstmaligen Start nur mit Internet. Für den Barcodeabruf wird die [Open Food Facts API](https://world.openfoodfacts.org/) genutzt; Produktdaten stammen aus einer offenen Community-Datenbank unter ODbL. Angaben sind zu prüfen, denn sie können unvollständig oder falsch sein. Der Scan selbst sendet das Kamerabild nicht an Open Food Facts, lediglich der erkannte Barcode wird abgefragt.

## iPhone-Schritte ohne Apple Watch
Eine normale iPhone-Web-App kann Apple Health **nicht direkt** lesen. Deshalb funktionieren folgende Optionen:
1. **Manuell:** Apple Health -> Schritte -> heutige Zahl ablesen -> in GymLog eintragen.
2. **Mit iOS Kurzbefehle:** Kurzbefehl erstellen, Aktion "Gesundheitsdaten suchen" (Typ Schritte, Startdatum heute), die Schrittwerte summieren, das Resultat mit "In Zwischenablage kopieren" kopieren. In GymLog > Ernährung > "Aus Zwischenablage" tippen.
3. **URL-Import (fortgeschritten):** Einen Kurzbefehl die URL `https://mayxer09.github.io/Gymlog/#gymsteps=6420&date=2026-12-01` mit der echten Schrittzahl öffnen lassen. **Achtung:** iOS kann Safari und eine zum Homescreen hinzugefügte Web-App in getrennten lokalen Speicherbereichen ausführen. Deshalb im Zweifel die Zwischenablage verwenden. Es gibt derzeit keine echte automatische Hintergrund-Synchronisation.

## Optional: Foto-KI mit eigenem privaten Server
Das Repository enthält `optional-photo-ai-worker.js` als Vorlage für einen Cloudflare Worker.
1. In deinem Cloudflare-Konto einen Worker erstellen, die Datei als Source verwenden.
2. Worker-Secrets setzen: `OPENAI_API_KEY` und `GYMLOG_TOKEN` (eigenes langes, zufälliges Geheimnis).
3. Variable `ALLOWED_ORIGIN` auf `https://mayxer09.github.io` setzen (bzw. deine tatsächliche GymLog-Domain).
4. Worker veröffentlichen. In GymLog > Ernährung > Ziele & Foto-KI-Einstellungen die HTTPS-URL des Workers und `GYMLOG_TOKEN` eintragen.
5. Beim Fotografieren bewusst "Mit KI schätzen" auswählen. Erst dann wird das Foto an deinen Server und von dort an die KI gesendet.

**Wichtig:** Niemals den OpenAI-API-Schlüssel oder den privaten Token ins öffentliche GitHub-Repository schreiben. Auch ein Worker mit einem Browser-Token kann missbraucht werden; für breiteren Einsatz sind Authentifizierung, Ratenlimits und Budgetgrenzen nötig. API-Nutzung kann Kosten verursachen. Ergebnisse sind **Schätzungen**, insbesondere bei Ölen, Soßen und Portionsgrössen. Server und API sind nicht automatisch eingerichtet oder kostenfrei mit ChatGPT Plus.

## Testliste vor Freigabe des Pull Requests
- Vorher ein JSON-Backup der bisherigen Daten erstellen.
- App öffnen und prüfen, dass bisherige Trainings und die neuen A/B/C-Pläne weiterhin sichtbar sind.
- Lebensmittel manuell speichern, Tagesbilanz prüfen, Favoriten hinzufügen, wiederverwenden und löschen.
- Einen echten Barcode scannen. Wenn Kamera nicht startet: Berechtigung prüfen und Barcode von Hand eintippen.
- Ein Foto aufnehmen und ohne KI abspeichern. Prüfen, ob Bild beim Tagesprotokoll dauerhaft gesichert wird (der Eintrag speichert es lokal und zeigt eine kleine Vorschau im Tagebuch).
- Schritte manuell eingeben und nach App-Neustart überprüfen.
- Ziele ändern und JSON-Backup exportieren/importieren.
- Bei eingerichtetem Backend Foto-KI ausdrücklich testen; ohne Backend ist diese Schaltfläche nur eine erklärte Einrichtungsoption.
- Auf iPhone die App nach Deployment komplett schliessen und erneut öffnen, ggf. bei Home-Screen-PWA Aktualisierung abwarten. Der Service-Worker-Cache verwendet eine neue Versionsnummer.

## iPhone Kurzbefehle: Schrittwert in GymLog übertragen (konkret)
1. Öffne die Apple-App **Kurzbefehle** → **+** → neuer Kurzbefehl, Name: `GymLog Schritte`.
2. Aktion **Health-Messungen suchen** (je nach iOS-Sprache „Gesundheitsdaten suchen“ / „Find Health Samples“). Filtere **Typ = Schritte** und **Startdatum = Heute**. Wenn die App um Zugriff auf Health bittet, erlaube nur das Lesen von Schritten.
3. Füge die Aktion **Statistik berechnen** / **Calculate Statistics** hinzu und wähle **Summe**. Verwende als Eingabe die Schrittwerte der vorherigen Aktion, nicht bloss die Anzahl der Messungen.
4. Aktion **In Zwischenablage kopieren** → Ergebnis der Summe übergeben.
5. Führe den Kurzbefehl aus, öffne GymLog → Ernährung → **Aus Zwischenablage**. Der Wert wird für den ausgewählten Tag gespeichert.

Hinweis: Die genauen Aktionsnamen können je nach iOS-Version etwas abweichen. Für einen realistischen Tageswert müssen **nur heutige Schritte** summiert werden. Bei mehreren Datenquellen können sich Überschneidungen ergeben; mit ausschliesslich iPhone ist das gewöhnlich einfacher. Der Kurzbefehl kann in der App „Kurzbefehle“ an deinen Home-Bildschirm angeheftet werden. Eine täglich geplante Automation kann das Kopieren auslösen, die Daten werden aber erst durch das Einfügen in GymLog übernommen.

## Laufband im Trainingsplan
Ab diesem Update enthalten **Plan A, B und C** sowie neue Pläne am Anfang **Laufband** mit eigenen Feldern für **Stufe** und **Minuten**. Standardstart: **Stufe 5,5 / 10 Minuten**; ändere die Werte über den Bearbeiten-Stift im Plan oder während des Trainings. Cardio wird separat von Kraftgewichten, Volumen und e1RM erfasst. Unter „Fortschritt“ kannst du den Verlauf der Stufe und Dauer ansehen.

**Vorherige Trainingsdaten werden nicht gelöscht.** Eine vorhandene alte Laufband-Übung vom Typ „Gewicht“ mit Trainingseinträgen wird nicht überschrieben; dafür wird eine separate Cardio-Übung `Laufband (Stufe/Minuten)` verwendet. Exporte enthalten die neuen CSV-Spalten `Stufe` und `Minuten`.
