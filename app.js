import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

const communes = {
  "hesdin-labbe": {
    name: "Hesdin-l'Abbé",
    postalCode: "62360",
    dates: [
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
    ]
  },
  "baincthun": {
    name: "Baincthun",
    postalCode: "62360",
    dates: [
      ["Ordures ménagères", "2026-12-01"],
      ["Papiers et cartons", "2026-12-03"],
      ["Verre", "2026-12-03"],
      ["Emballages", "2026-12-10"],
      ["Verre", "2026-12-10"],
      ["Ordures ménagères", "2026-12-15"],
      ["Papiers et cartons", "2026-12-17"],
      ["Verre", "2026-12-17"],
      ["Emballages", "2026-12-24"],
      ["Verre", "2026-12-24"],
      ["Ordures ménagères", "2026-12-29"],
      ["Papiers et cartons", "2026-12-31"],
      ["Verre", "2026-12-31"],
      ["Emballages", "2027-01-07"],
      ["Verre", "2027-01-07"],
      ["Ordures ménagères", "2027-01-12"],
      ["Papiers et cartons", "2027-01-14"],
      ["Verre", "2027-01-14"],
      ["Emballages", "2027-01-21"],
      ["Verre", "2027-01-21"],
      ["Ordures ménagères", "2027-01-26"],
      ["Papiers et cartons", "2027-01-28"],
      ["Verre", "2027-01-28"]
    ]
  },
  "isques": {
    name: "Isques",
    postalCode: "62360",
    dates: [
      ["Ordures ménagères", "2026-12-01"],
      ["Emballages", "2026-12-01"],
      ["Verre", "2026-12-03"],
      ["Papiers et cartons", "2026-12-08"],
      ["Verre", "2026-12-10"],
      ["Ordures ménagères", "2026-12-15"],
      ["Emballages", "2026-12-15"],
      ["Verre", "2026-12-17"],
      ["Papiers et cartons", "2026-12-22"],
      ["Verre", "2026-12-24"],
      ["Ordures ménagères", "2026-12-29"],
      ["Emballages", "2026-12-29"],
      ["Verre", "2026-12-31"],
      ["Papiers et cartons", "2027-01-05"],
      ["Verre", "2027-01-07"],
      ["Ordures ménagères", "2027-01-12"],
      ["Emballages", "2027-01-12"],
      ["Verre", "2027-01-14"],
      ["Papiers et cartons", "2027-01-19"],
      ["Verre", "2027-01-21"],
      ["Ordures ménagères", "2027-01-26"],
      ["Emballages", "2027-01-26"],
      ["Verre", "2027-01-28"]
    ]
  },
  "saint-etienne-au-mont": {
    name: "Saint-Étienne-au-Mont",
    postalCode: "62360",
    dates: [
      ["Emballages", "2026-12-14"],
      ["Verre", "2026-12-14"],
      ["Ordures ménagères", "2026-12-21"],
      ["Papiers et cartons", "2026-12-21"],
      ["Verre", "2026-12-21"],
      ["Emballages", "2026-12-28"],
      ["Verre", "2026-12-28"],
      ["Ordures ménagères", "2027-01-04"],
      ["Papiers et cartons", "2027-01-04"],
      ["Verre", "2027-01-04"],
      ["Emballages", "2027-01-11"],
      ["Verre", "2027-01-11"],
      ["Ordures ménagères", "2027-01-18"],
      ["Papiers et cartons", "2027-01-18"],
      ["Verre", "2027-01-18"],
      ["Emballages", "2027-01-25"],
      ["Verre", "2027-01-25"]
    ]
  },
  "hesdigneul": {
    name: "Hesdigneul-lès-Boulogne",
    postalCode: "62360",
    dates: [
      ["Emballages", "2026-12-14"],
      ["Verre", "2026-12-14"],
      ["Ordures ménagères", "2026-12-21"],
      ["Papiers et cartons", "2026-12-21"],
      ["Verre", "2026-12-21"],
      ["Emballages", "2026-12-28"],
      ["Verre", "2026-12-28"],
      ["Ordures ménagères", "2027-01-04"],
      ["Papiers et cartons", "2027-01-04"],
      ["Verre", "2027-01-04"],
      ["Emballages", "2027-01-11"],
      ["Verre", "2027-01-11"],
      ["Ordures ménagères", "2027-01-18"],
      ["Papiers et cartons", "2027-01-18"],
      ["Verre", "2027-01-18"],
      ["Emballages", "2027-01-25"],
      ["Verre", "2027-01-25"]
    ]
  },
  "saint-leonard": {
    name: "Saint-Léonard",
    postalCode: "62360",
    dates: [
      ["Verre", "2026-12-02"],
      ["Ordures ménagères", "2026-12-07"],
      ["Papiers et cartons", "2026-12-07"],
      ["Verre", "2026-12-09"],
      ["Emballages", "2026-12-14"],
      ["Verre", "2026-12-16"],
      ["Ordures ménagères", "2026-12-21"],
      ["Papiers et cartons", "2026-12-21"],
      ["Verre", "2026-12-23"],
      ["Emballages", "2026-12-28"],
      ["Verre", "2026-12-30"],
      ["Ordures ménagères", "2027-01-04"],
      ["Papiers et cartons", "2027-01-04"],
      ["Verre", "2027-01-06"],
      ["Emballages", "2027-01-11"],
      ["Verre", "2027-01-13"],
      ["Ordures ménagères", "2027-01-18"],
      ["Papiers et cartons", "2027-01-18"],
      ["Verre", "2027-01-20"],
      ["Emballages", "2027-01-25"],
      ["Verre", "2027-01-27"]
    ]
  }
};

const COMMUNE_KEY = "sorttapoub_commune";
const LEGACY_STORAGE_KEY = "sorttapoub_collections";
const REMINDER_HOUR_KEY = "sorttapoub_reminder_hour";
const REMINDER_MINUTE_KEY = "sorttapoub_reminder_minute";

const settings = {
  reminderHour: Number(localStorage.getItem(REMINDER_HOUR_KEY) ?? 19),
  reminderMinute: Number(localStorage.getItem(REMINDER_MINUTE_KEY) ?? 0)
};

let selectedCommuneId = localStorage.getItem(COMMUNE_KEY) || "hesdin-labbe";
if (!communes[selectedCommuneId]) selectedCommuneId = "hesdin-labbe";

const communeSelect = document.getElementById("communeSelect");
const main = document.querySelector("main");
const nextCollection = document.getElementById("nextCollection");
const reminderTimeInput = document.getElementById("reminderTime");
const saveReminderTimeButton = document.getElementById("saveReminderTime");
const reminderStatus = document.getElementById("reminderStatus");

if (!main || !nextCollection || !communeSelect || !reminderTimeInput || !saveReminderTimeButton) {
  console.error("SORT-TA-POUB : élément HTML manquant. Vérifie index.html.");
} else {
  communeSelect.value = selectedCommuneId;

  const storedHour = String(settings.reminderHour).padStart(2, "0");
  const storedMinute = String(settings.reminderMinute).padStart(2, "0");
  reminderTimeInput.value = `${storedHour}:${storedMinute}`;

  main.insertAdjacentHTML("beforeend", `
    <section class="card calendar-card">
      <h2>📅 Mon calendrier</h2>
      <p>Ajoute ou supprime tes dates de collecte.</p>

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
  const notificationButton = document.getElementById("notificationButton");

  dateInput.min = dateKey(new Date());

  function storageKeyFor(communeId) {
    return `sorttapoub_collections_${communeId}`;
  }

  function loadCollections(communeId) {
    const key = storageKeyFor(communeId);
    let saved = localStorage.getItem(key);

    // Les anciennes collectes appartiennent à Hesdin-l'Abbé.
    if (saved === null && communeId === "hesdin-labbe") {
      saved = localStorage.getItem(LEGACY_STORAGE_KEY);
    }

    let items = [];
    try {
      items = saved ? JSON.parse(saved) : [];
      if (!Array.isArray(items)) items = [];
    } catch (error) {
      console.error("Calendrier local illisible :", error);
      items = [];
    }

    return items;
  }

  let collections = loadCollections(selectedCommuneId);

  function saveCollections() {
    localStorage.setItem(storageKeyFor(selectedCommuneId), JSON.stringify(collections));

    if (selectedCommuneId === "hesdin-labbe") {
      localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(collections));
    }
  }

  function addOfficialDates(communeId) {
    const officialDates = communes[communeId].dates;

    officialDates.forEach(([type, date], index) => {
      const exists = collections.some(item => item.type === type && item.date === date);
      if (!exists) {
        collections.push({
          id: Number(date.replaceAll("-", "")) * 100 + index,
          type,
          date,
          reminded: false,
          source: "calendrier-officiel-2026"
        });
      }
    });

    collections.sort((a, b) => a.date.localeCompare(b.date));
    saveCollections();
  }

  function dateKey(date) {
    const d = new Date(date);
    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
  }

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

    if (next) {
            const d = new Date(next.date + "T12:00:00");
      nextCollection.innerHTML = `
        <div style="
          padding:20px;
          border-left:6px solid ${getBinColor(next.type)};
          border-radius:14px;
          background:#F1F4EA;
        ">
          <div style="font-size:13px;color:#71816F;font-weight:bold;">À PRÉPARER</div>
          <div style="display:flex;align-items:center;gap:12px;margin:14px 0;">
            <span style="transform:scale(1.7);margin:8px;">${binIcon(next.type)}</span>
            <strong style="font-size:21px;color:#183D2B;">${next.type}</strong>
          </div>
          <div style="font-size:25px;font-weight:bold;color:#183D2B;">
            ${d.toLocaleDateString("fr-FR")}
          </div>
          <p style="margin-top:10px;">
            🌙 Pense à sortir ta poubelle la veille à ${String(settings.reminderHour).padStart(2, "0")} h ${String(settings.reminderMinute).padStart(2, "0")} !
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
          <button type="button" data-delete="${item.id}">Supprimer</button>
        </div>
      `).join("")}
    `;
  }

  async function programmerRappels() {
    if (!Capacitor.isNativePlatform()) return;

    try {
      const pending = await LocalNotifications.getPending();
      if (pending.notifications.length > 0) {
        await LocalNotifications.cancel({ notifications: pending.notifications });
      }

      const maintenant = new Date();
      const notifications = collections
        .map((item, index) => {
          const dateRappel = new Date(item.date + "T00:00:00");
          dateRappel.setDate(dateRappel.getDate() - 1);
          dateRappel.setHours(settings.reminderHour, settings.reminderMinute, 0, 0);

          return {
            id: index + 1,
            title: "SORT-TA-POUB 🌿",
            body: `Pense à sortir : ${item.type} demain !`,
            schedule: { at: dateRappel }
          };
        })
        .filter(notification => notification.schedule.at > maintenant);

      if (notifications.length) {
        await LocalNotifications.schedule({ notifications });
      }

      console.log("Rappels Android programmés pour", communes[selectedCommuneId].name);
    } catch (error) {
      console.error("Erreur de programmation des rappels :", error);
    }
  }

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

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const type = document.getElementById("binType").value;
    const date = dateInput.value;
    if (!date) return;

    collections.push({
      id: Date.now(),
      type,
      date,
      reminded: false,
      source: "ajout-manuel"
    });

    saveCollections();
    displayCollections();
    await programmerRappels();
    form.reset();
  });

  list.addEventListener("click", async event => {
    const button = event.target.closest("button[data-delete]");
    if (!button) return;

    const id = Number(button.dataset.delete);
    if (!id) return;

    collections = collections.filter(item => Number(item.id) !== id);
    saveCollections();
    displayCollections();
    await programmerRappels();
  });

  notificationButton.addEventListener("click", enableNotifications);

  communeSelect.addEventListener("change", async () => {
    const newCommuneId = communeSelect.value;
    if (!communes[newCommuneId]) return;

    selectedCommuneId = newCommuneId;
    localStorage.setItem(COMMUNE_KEY, selectedCommuneId);

    collections = loadCollections(selectedCommuneId);
    addOfficialDates(selectedCommuneId);
    displayCollections();
    await programmerRappels();
  });

  saveReminderTimeButton.addEventListener("click", async () => {
    const [hour, minute] = reminderTimeInput.value.split(":").map(Number);
    if (!Number.isInteger(hour) || !Number.isInteger(minute)) return;

    settings.reminderHour = hour;
    settings.reminderMinute = minute;

    localStorage.setItem(REMINDER_HOUR_KEY, String(hour));
    localStorage.setItem(REMINDER_MINUTE_KEY, String(minute));

    displayCollections();
    await programmerRappels();

    if (reminderStatus) {
      reminderStatus.textContent = "Heure du rappel enregistrée ! 🌿";
    }
  });

  addOfficialDates(selectedCommuneId);
  displayCollections();

  if (Capacitor.isNativePlatform()) {
    programmerRappels();
  }
}
