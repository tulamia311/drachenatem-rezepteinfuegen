// ZutatenZirkus - Drachenatem JavaScript - Rezept einfügen!

// Arrays für strukturierte Zutatenverwaltung (Basis für 1 Portion)
let zutaten = ["Huhn", "Currypulver", "Kokosmilch", "Ingwer", "Zwiebel", "Reis", "Zitronensaft", "Chili"];
let mengen = [1, 10, 250, 2, 1, 200, 20, 0.5];
let einheiten = ["Stk.", "g", "ml", "g", "Stk.", "g", "ml", "g"];

// HTML-Elemente holen
const portionsInput = document.getElementById('portions');
const ingredientsList = document.querySelector('.ingredients-list');

// Funktion: Zutatenliste dynamisch generieren
function aktualisiereZutaten() {
    // Portionsmenge aus Input-Feld holen
    let portionsmenge = parseFloat(portionsInput.value);

    // Validierung: Prüfung ob Eingabe gültig ist
    if (portionsmenge <= 0 || isNaN(portionsmenge)) {
        alert("Fehler: Die Portionsmenge muss größer als 0 sein!");
        portionsInput.value = 1;
        portionsmenge = 1;
    }

    console.log("=== Rezept wird aktualisiert ===");
    console.log("Portionsmenge:", portionsmenge);

    // HTML für Zutatenliste generieren
    let htmlInhalt = "";

    for (let i = 0; i < zutaten.length; i++) {
        // Menge für aktuelle Portionszahl berechnen
        let berechneteMenge = mengen[i] * portionsmenge;

        // HTML-Zeile für diese Zutat erstellen
        htmlInhalt += '<li>';
        htmlInhalt += '<span class="ingredient">' + zutaten[i] + '</span> ';
        htmlInhalt += '<span class="amount">' + berechneteMenge + einheiten[i] + '</span>';
        htmlInhalt += '</li>';

        // Konsolen-Ausgabe zur Kontrolle
        console.log(zutaten[i] + ": " + berechneteMenge + " " + einheiten[i]);
    }

    // Generiertes HTML in die Liste einfügen
    ingredientsList.innerHTML = htmlInhalt;

    console.log("Zutatenliste wurde aktualisiert!");
}

// Event Listener: Reagiert auf Änderungen im Input-Feld
portionsInput.addEventListener('input', aktualisiereZutaten);
portionsInput.addEventListener('change', aktualisiereZutaten);

// Initiale Anzeige beim Laden der Seite
aktualisiereZutaten();

// Popup-Funktionalität mit classList.toggle()
const allergenInfo = document.getElementById('allergenInfo');
const allergenPopup = document.getElementById('allergenPopup');
const closePopup = document.getElementById('closePopup');

// Info-Icon öffnet das Popup
allergenInfo.addEventListener('click', function() {
    allergenPopup.classList.toggle('active');
    console.log('Popup geöffnet');
});

// Schließen-Button schließt das Popup
closePopup.addEventListener('click', function() {
    allergenPopup.classList.toggle('active');
    console.log('Popup geschlossen');
});

// Klick auf Overlay (außerhalb der Box) schließt das Popup
allergenPopup.addEventListener('click', function(event) {
    if (event.target === allergenPopup) {
        allergenPopup.classList.toggle('active');
        console.log('Popup geschlossen durch Overlay-Klick');
    }
});
