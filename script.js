const notice = document.getElementById("notice");
let noticeTimer;

function showNotice(message) {
  notice.textContent = message;
  notice.classList.add("visible");
  window.clearTimeout(noticeTimer);
  noticeTimer = window.setTimeout(() => {
    notice.classList.remove("visible");
  }, 2600);
}

const settingsScreen = document.getElementById("settings-screen");

const leagueScreen = document.getElementById("league-screen");
const leagueMainPanel = document.getElementById("league-main-panel");
const leagueRegionsPanel = document.getElementById("league-regions-panel");
const leagueClubsPanel = document.getElementById("league-clubs-panel");
const firstLeagueClubs = document.getElementById("first-league-clubs");

const firstLeagueClubData = [
  { name: "Banská Bystrica", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", initials: "BB" },
  { name: "Dunajská Streda", colors: ["#f4d21f", "#2464c5"], colorNames: "Žltá · Modrá", initials: "DS" },
  { name: "Komárno", colors: ["#813bb5", "#f4f4f2"], colorNames: "Fialová · Biela", initials: "K" },
  { name: "Košice", colors: ["#70c9ed", "#f2d52e"], colorNames: "Svetlomodrá · Žltá", initials: "KE" },
  { name: "Michalovce", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá", initials: "M" },
  { name: "Podbrezová", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", initials: "P" },
  { name: "Ružomberok", colors: ["#f4f4f2", "#2864a5"], colorNames: "Biela · Modrá", initials: "R" },
  { name: "S. Bratislava", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela", initials: "SB" },
  { name: "Skalica", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela", initials: "S" },
  { name: "Trenčín", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", initials: "T" },
  { name: "Trnava", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna", initials: "TR" },
  { name: "Žilina", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá", initials: "Z" }
];

function crestMarkup(club) {
  return `<svg class="club-crest" viewBox="0 0 52 60" aria-hidden="true">
    <path d="M4 4 H48 V34 Q45 47 26 57 Q7 47 4 34 Z" fill="${club.colors[0]}" stroke="#e9eef0" stroke-width="2"/>
    <path d="M26 5 H48 V34 Q45 47 26 57 Z" fill="${club.colors[1]}"/>
    <path d="M4 4 H48 V34 Q45 47 26 57 Q7 47 4 34 Z" fill="none" stroke="#e9eef0" stroke-width="2"/>
    <path d="M26 6 V54" stroke="rgba(255,255,255,.55)" stroke-width="1"/>
    <text x="26" y="32" text-anchor="middle" font-family="Arial,sans-serif" font-size="${club.initials.length > 1 ? 12 : 16}" font-weight="900" fill="${club.initials === "TR" ? "#fff" : "#17232d"}" stroke="rgba(0,0,0,.18)" stroke-width=".4" paint-order="stroke">${club.initials}</text>
  </svg>`;
}

firstLeagueClubData.forEach((club) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "club-option";
  button.innerHTML = `${crestMarkup(club)}<span class="club-name">${club.name}</span><span class="club-colors">${club.colorNames}</span><span class="league-arrow">›</span>`;
  button.addEventListener("click", () => {
    const selectedClub = { name: club.name, colors: club.colors, colorNames: club.colorNames, initials: club.initials, league: "1. Liga" };
    try { localStorage.setItem("sfm-selected-club", JSON.stringify(selectedClub)); } catch (error) {}
    showNotice(`${club.name} vybraný klub. Výber uložený.`);
  });
  firstLeagueClubs.appendChild(button);
});

document.getElementById("new-career").addEventListener("click", () => {
  leagueMainPanel.hidden = false;
  leagueRegionsPanel.hidden = true;
  leagueScreen.hidden = false;
});

document.getElementById("league-back").addEventListener("click", () => {
  if (!leagueClubsPanel.hidden) {
    leagueClubsPanel.hidden = true;
    leagueMainPanel.hidden = false;
  } else if (!leagueRegionsPanel.hidden) {
    leagueRegionsPanel.hidden = true;
    leagueMainPanel.hidden = false;
  } else {
    leagueScreen.hidden = true;
  }
});

document.getElementById("third-league").addEventListener("click", () => {
  leagueMainPanel.hidden = true;
  leagueRegionsPanel.hidden = false;
});

document.querySelectorAll("[data-league]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.league === "1. Liga") {
      leagueMainPanel.hidden = true;
      leagueClubsPanel.hidden = false;
    } else {
      showNotice(`${button.dataset.league} – výber klubov pripravujeme.`);
    }
  });
});

document.querySelectorAll("[data-region]").forEach((button) => {
  button.addEventListener("click", () => {
    showNotice(`${button.dataset.region} vybraná. Výber klubov pripravujeme.`);
  });
});

document.getElementById("continue-career").addEventListener("click", () => {
  showNotice("Zatiaľ nemáš uloženú žiadnu kariéru.");
});

document.getElementById("settings").addEventListener("click", () => {
  settingsScreen.hidden = false;
});

document.getElementById("settings-back").addEventListener("click", () => {
  settingsScreen.hidden = true;
});

const volumeSlider = document.getElementById("volume-slider");
const volumeValue = document.getElementById("volume-value");

let savedVolume = 70;
try {
  const storedVolume = localStorage.getItem("sfm-volume");
  if (storedVolume !== null && Number.isFinite(Number(storedVolume))) {
    savedVolume = Math.min(100, Math.max(0, Number(storedVolume)));
  }
} catch (error) {
  // The slider still works for this session if storage is unavailable.
}

volumeSlider.value = String(savedVolume);
volumeValue.value = `${savedVolume} %`;
volumeValue.textContent = `${savedVolume} %`;

volumeSlider.addEventListener("input", () => {
  const value = Number(volumeSlider.value);
  volumeValue.value = `${value} %`;
  volumeValue.textContent = `${value} %`;
  try {
    localStorage.setItem("sfm-volume", String(value));
  } catch (error) {
    // Keep the current value in the interface if storage is unavailable.
  }
});
