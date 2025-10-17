# ZutatenZirkus - Drachenatem-Curry - Rezept einfügen!

Ein interaktives Rezeptprojekt mit dynamischer Portionsberechnung und Live-Aktualisierung.

## Projektbeschreibung

Diese Webseite zeigt das Rezept "Drachenatem-Curry" und demonstriert die dynamische Manipulation von HTML-Inhalten mit JavaScript. Das Projekt reagiert auf Benutzereingaben und aktualisiert die Zutatenliste automatisch basierend auf der gewählten Portionsmenge.

## Dynamische Rezeptanzeige - Die Hauptfunktion!

### Was passiert?
Die Webseite reagiert **live** auf Änderungen im Portionen-Eingabefeld und aktualisiert automatisch alle Zutatenmengen im HTML.

### Funktionsweise

**1. Event Listener auf Input-Feld**
```javascript
portionsInput.addEventListener('input', aktualisiereZutaten);
portionsInput.addEventListener('change', aktualisiereZutaten);
```
- Reagiert sofort auf jede Änderung im Eingabefeld
- Ruft die Funktion `aktualisiereZutaten()` auf

**2. Eingabe-Validierung**
```javascript
if (portionsmenge <= 0 || isNaN(portionsmenge)) {
    alert("Fehler: Die Portionsmenge muss größer als 0 sein!");
    portionsInput.value = 1;
    portionsmenge = 1;
}
```
- Prüft ob Eingabe gültig ist (> 0 und eine Zahl)
- Zeigt Fehlermeldung bei ungültiger Eingabe
- Setzt Wert automatisch auf 1 zurück

**3. Mengenberechnung mit for-Schleife**
```javascript
for (let i = 0; i < zutaten.length; i++) {
    let berechneteM enge = mengen[i] * portionsmenge;
    htmlInhalt += '<li>';
    htmlInhalt += '<span class="ingredient">' + zutaten[i] + '</span> ';
    htmlInhalt += '<span class="amount">' + berechneteM enge + einheiten[i] + '</span>';
    htmlInhalt += '</li>';
}
```
- Durchläuft alle Zutaten
- Berechnet neue Menge: `Basismenge × Portionen`
- Baut HTML-String mit allen Zutaten auf

**4. HTML dynamisch einfügen**
```javascript
ingredientsList.innerHTML = htmlInhalt;
```
- Ersetzt kompletten Inhalt der Zutatenliste
- Zeigt aktualisierte Mengen sofort im Browser an

### Beispiel
- **Eingabe: 1 Portion** → Huhn: 1 Stk., Reis: 200g
- **Eingabe: 2 Portionen** → Huhn: 2 Stk., Reis: 400g
- **Eingabe: 0.5 Portionen** → Huhn: 0.5 Stk., Reis: 100g

### Verwendete Techniken
- `document.getElementById()` - Element aus HTML holen
- `document.querySelector()` - Element per CSS-Selektor finden
- `addEventListener()` - Auf Änderungen reagieren
- `innerHTML` - HTML-Inhalt dynamisch setzen
- `parseFloat()` - String in Zahl umwandeln
- `isNaN()` - Prüfen ob gültige Zahl

## Popup-Funktionalität

### Features
- **Info-Icon (ⓘ)**: Klickbares Icon neben dem Rezepttitel
- **Overlay**: Halbtransparenter Hintergrund mit Allergene-Liste
- **Schließen-Button (✕)**: Oben rechts in der Box
- **Klick außerhalb**: Schließt das Popup ebenfalls

## Array-Struktur

- **Drei synchrone Arrays**: `zutaten[]`, `mengen[]`, `einheiten[]`
- **Index-Zuordnung**: Gleiche Indizes gehören zur selben Zutat zusammen
- **Strukturierte Datenhaltung**: Jede Zutat besteht aus Name, Menge und Einheit

## Berechnungsfunktion

- **Automatische Berechnung**: Zutatenmenge wird mit Portionszahl multipliziert
- **Console-Ausgabe**: Ergebnisse werden in der Browser-Konsole angezeigt

## Prüfungsfunktion

- **Eingabevalidierung**: Prüfung ob Portionsmenge > 0
- **if-else-Logik**: Unterschiedliche Behandlung für gültige/ungültige Eingaben
- **Fehlerbehandlung**: Alert-Meldung bei ungültigen Werten
- **Robuster Code**: Verhindert sinnlose Berechnungen

## Funktionsweise

**Bei gültigen Eingaben (portionsmenge > 0):**
- Berechnung wird durchgeführt
- Ergebnisse in der Konsole ausgegeben

**Bei ungültigen Eingaben (portionsmenge ≤ 0):**
- Alert-Meldung: "Fehler: Die Portionsmenge muss größer als 0 sein!"
- Keine Berechnung wird durchgeführt

## Technische Hinweise

### Favicon 404-Fehler
**Problem:** Browser-Konsole zeigt "GET favicon.ico 404 (Not Found)" Fehler

**Ursache:** Browser sucht automatisch nach einem Website-Icon, das nicht vorhanden ist

**Lösung:** Hinzufügung von `<link rel="icon" href="data:,">` im HTML-Head verhindert die Favicon-Anfrage

**Auswirkung:** Dieser Fehler beeinträchtigt die JavaScript-Funktionalität nicht - er ist rein kosmetisch

