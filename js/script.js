// Gemeinsame JavaScript-Datei für RoomInstant Website

// Mock-Funktionen für Formulare und Buttons
function showDemoMessage(event) {
  event.preventDefault();
  alert('Demo: Keine echte Buchung oder Zahlung.');
}

// Event-Listener für alle relevanten Buttons und Formulare hinzufügen
document.addEventListener('DOMContentLoaded', function() {
  // Buttons für Kaufen/Abonnieren/Buchen/Senden
  const buttons = document.querySelectorAll('button[type="submit"], input[type="submit"], .mock-button');
  buttons.forEach(button => {
    button.addEventListener('click', showDemoMessage);
  });

  // Formulare
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', showDemoMessage);
  });
});