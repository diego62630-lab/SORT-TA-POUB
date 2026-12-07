
const nextCollection = document.getElementById("nextCollection");

// Configuration de l'application
const settings = {
  commune: "Hesdin-l'Abbé",
  postalCode: "62360",
  reminderHour: 19,
  reminderDayBefore: true
};

// Affichage du calendrier en attente
function displayCollectionInfo() {
  nextCollection.innerHTML = `
    <h2>Calendrier à configurer</h2>
    <p>
      Nous préparons les jours officiels de collecte
      pour ${settings.commune}.
    </p>
    <p class="status">🌱 Rappel souhaité : la veille à 19 h</p>
  `;
}

// Enregistrement des préférences
function saveSettings() {
  localStorage.setItem(
    "sorttapoub_settings",
    JSON.stringify(settings)
  );
}

// Initialisation
function initApp() {
  saveSettings();
  displayCollectionInfo();
}

initApp();
