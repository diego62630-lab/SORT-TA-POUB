import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';
const settings = {
  commune: "Hesdin-l'Abbé",
  postalCode: "62360",
  reminderHour: Number(localStorage.getItem("sorttapoub_reminder_hour") || 19),
  reminderMinute: Number(localStorage.getItem("sorttapoub_reminder_minute") || 0)
};

const STORAGE_KEY = "sorttapoub_collections";

let collections = JSON.parse(
  localStorage.getItem(STORAGE_KEY) || "[]"
);

// Calendrier décembre 2026 et janvier 2027
const calendrierInitial = [
  ["Ordures ménagères", "2026-12-01"],
  ["Emballages", "2026-12-02"],
  ["Verre", "2026-12-07"],
  ["Papiers et cartons", "2026-12-09"],
  ["Verre", "2026-12-14"],
  ["Ordures ménagères", "2026-12-15"],
  ["Emballages", "2026-12-16"],
  ["Verre", "2026-12-21"],
  ["Papiers et cartons", "2026-12-23"],
  ["Verre", "2026-12-28"],
  ["Ordures ménagères", "2026-12-29"],
  ["Emballages", "2026-12-30"],
  ["Verre", "2027-01-04"],
  ["Papiers et cartons", "2027-01-06"],
  ["Verre", "2027-01-11"],
  ["Ordures ménagères", "2027-01-12"],
  ["Emballages", "2027-01-13"],
  ["Verre", "2027-01-18"],
  ["Papiers et cartons", "2027-01-20"],
  ["Verre", "2027-01-25"],
  ["Ordures ménagères", "2027-01-26"],
  ["Emballages", "2027-01-27"]
];

calendrierInitial.forEach(([type, date]) => {
  const existe = collections.some(
    item => item.type === type && item.date === date
  );

  if (!existe) {
    collections.push({
      id: Number(date.replaceAll("-", "")) + type.length,
      type,
      date,
      reminded: false
    });
  }
});

collections.sort((a, b) => a.date.localeCompare(b.date));
localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));

const main = document.querySelector("main");

main.insertAdjacentHTML("beforeend", `
  <section class="card calendar-card">
    <h2>📅 Mon calendrier</h2>
    <p>Ajoute tes prochaines dates de collecte.</p>

    <form id="collectionForm">
      <label for="binType">Type de poubelle</label>
      <select id="binType" required>
        <option value="Ordures ménagères">🗑️ Ordures ménagères</option>
        <option value="Emballages">♻️ Emballages</option>
        <option value="Papiers et cartons">📦 Papiers et cartons</option>
        <option value="Verre">🍾 Verre</option>
        <option value="Déchets verts">🍃 Déchets verts</option>
      </select>

      <label for="collectionDate">Date de collecte</label>
      <input type="date" id="collectionDate" required>

      <button type="submit">Ajouter la collecte</button>
    </form>

    <button type="button" id="notificationButton">
      🔔 Activer les notifications
    </button>

    <div id="collectionList"></div>
  </section>
`);

const form = document.getElementById("collectionForm");
const dateInput = document.getElementById("collectionDate");
const list = document.getElementById("collectionList");

dateInput.min = new Date().toLocaleDateString("en-CA");

function saveCollections() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(collections));
}

function dateKey(date) {
  const d = new Date(date);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0")
  ].join("-");
}
// Petites poubelles colorées
function getBinColor(type) {
  const colors = {
    "Ordures ménagères": "#777D82",
    "Emballages": "#F2C230",
    "Papiers et cartons": "#2585D8",
    "Verre": "#25834A",
    "Déchets verts": "#79A943"
  };

  return colors[type] || "#777D82";
}

function binIcon(type) {
  const color = getBinColor(type);

  return `
    <span aria-hidden="true" style="
      display:inline-block;
      position:relative;
      width:17px;
      height:20px;
      margin-right:9px;
      background:${color};
      border-radius:3px 3px 5px 5px;
      border-top:4px solid ${color};
      box-shadow:inset 5px 0 rgba(255,255,255,0.18);
      vertical-align:middle;
    "></span>
  `;
}

function displayCollections() {
  collections.sort((a, b) => a.date.localeCompare(b.date));

  const today = dateKey(new Date());
  const upcoming = collections.filter(item => item.date >= today);
  const next = upcoming[0];
  const nextCollection = document.getElementById("nextCollection");

  if (next) {
    const d = new Date(next.date + "T12:00:00");

    nextCollection.innerHTML = `
      <div style="
        padding:20px;
        border-left:6px solid ${getBinColor(next.type)};
        border-radius:14px;
        background:#F1F4EA;
      ">
        <div style="font-size:13px;color:#71816F;font-weight:bold;">
          À PRÉPARER
        </div>

        <div style="
          display:flex;
          align-items:center;
          gap:12px;
          margin:14px 0;
        ">
          <span style="transform:scale(1.7);margin:8px;">
            ${binIcon(next.type)}
          </span>
          <strong style="font-size:21px;color:#183D2B;">
            ${next.type}
          </strong>
        </div>

        <div style="font-size:25px;font-weight:bold;color:#183D2B;">
          ${d.toLocaleDateString("fr-FR")}
        </div>

        <p style="margin-top:10px;">
          🌙 Pense à sortir ta poubelle la veille à 19 h !
        </p>
      </div>
    `;
  } else {
    nextCollection.innerHTML = `
      <h2>Aucune collecte programmée</h2>
      <p>Ajoute une date dans ton calendrier.</p>
    `;
  }

  if (!upcoming.length) {
    list.innerHTML = "<p>Aucune prochaine collecte enregistrée.</p>";
    return;
  }

  list.innerHTML = `
    <h3>Mes prochaines collectes</h3>
    ${upcoming.map(item => `
      <div class="collection-entry">
        <strong>${binIcon(item.type)}${item.type}</strong>
        <span>${new Date(item.date + "T12:00:00").toLocaleDateString("fr-FR")}</span>
        <button type="button" data-delete="${item.id}">
          Supprimer
        </button>
      </div>
    `).join("")}
  `;
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const type = document.getElementById("binType").value;
  const date = dateInput.value;

  if (!date) return;

  collections.push({
    id: Date.now(),
    type,
    date,
    reminded: false
  });

  saveCollections();
displayCollections();

if (Capacitor.isNativePlatform()) {
  programmerRappels();
}

form.reset();
});
list.addEventListener("click", event => {
  const id = Number(event.target.dataset.delete);

  if (!id) return;
collections = collections.filter(item => item.id !== id);
saveCollections();
displayCollections();
});
async function enableNotifications() {
  try {
    const permission = await LocalNotifications.requestPermissions();

    if (permission.display === "granted") {
      alert("Notifications Android autorisées !");
      await programmerRappels();
    } else {
      alert("Autorisation des notifications refusée.");
    }
  } catch (error) {
    console.error("Erreur notifications :", error);
    alert("Impossible d'activer les notifications.");
  }
}
document.getElementById("notificationButton")
  .addEventListener("click", enableNotifications);
async function programmerRappels() {
  try {
    const pending = await LocalNotifications.getPending();

    if (pending.notifications.length > 0) {
      await LocalNotifications.cancel({
        notifications: pending.notifications
      });
    }

    const maintenant = new Date();

    const notifications = collections
      .map((item, index) => {
        const dateRappel = new Date(item.date + "T00:00:00");
        dateRappel.setDate(dateRappel.getDate() - 1);
        dateRappel.setHours(
  settings.reminderHour,
  settings.reminderMinute,
  0,
  0
);
        return {
          id: index + 1,
          title: "SORT-TA-POUB 🌿",
          body: `Pense à sortir : ${item.type} demain !`,
          schedule: { at: dateRappel }
        };
      })
      .filter(notification => notification.schedule.at > maintenant);

    if (notifications.length > 0) {
      await LocalNotifications.schedule({ notifications });
    }

    console.log("Rappels Android programmés !");
  } catch (error) {
    console.error("Erreur de programmation :", error);
  }
}

displayCollections();
const reminderTimeInput = document.getElementById("reminderTime");
const saveReminderTimeButton = document.getElementById("saveReminderTime");
const reminderStatus = document.getElementById("reminderStatus");

saveReminderTimeButton.addEventListener("click", async () => {
  const [hour, minute] = reminderTimeInput.value.split(":").map(Number);

  settings.reminderHour = hour;
  settings.reminderMinute = minute;

  localStorage.setItem("sorttapoub_reminder_hour", hour);
  localStorage.setItem("sorttapoub_reminder_minute", minute);

  if (Capacitor.isNativePlatform()) {
    await programmerRappels();
  }

  reminderStatus.textContent = "Heure du rappel enregistrée ! 🌿";
});
if (Capacitor.isNativePlatform()) {
  programmerRappels();
}
