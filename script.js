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
  { name: "Banská Bystrica", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", emblem: '<path d="M10 39 L21 19 L29 29 L36 15 L47 39 Z" fill="currentColor"/><path d="M13 43 H44" stroke="currentColor" stroke-width="3"/>' },
  { name: "Dunajská Streda", colors: ["#f4d21f", "#2464c5"], colorNames: "Žltá · Modrá", emblem: '<path d="M10 35 Q18 27 26 35 T42 35 M10 43 Q18 35 26 43 T42 43" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="36" cy="17" r="7" fill="currentColor"/>' },
  { name: "Komárno", colors: ["#813bb5", "#f4f4f2"], colorNames: "Fialová · Biela", emblem: '<path d="M13 42 V24 H20 V18 H26 V24 H32 V15 H39 V24 H45 V42 Z" fill="currentColor"/><path d="M10 45 H48" stroke="currentColor" stroke-width="3"/>' },
  { name: "Košice", colors: ["#70c9ed", "#f2d52e"], colorNames: "Svetlomodrá · Žltá", emblem: '<path d="M26 12 L30 23 L42 23 L33 31 L36 43 L26 36 L16 43 L19 31 L10 23 L22 23 Z" fill="currentColor"/>' },
  { name: "Michalovce", colors: ["#2464c5", "#f2d52e"], colorNames: "Modrá · Žltá", emblem: '<circle cx="26" cy="29" r="15" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 14 V44 M11 29 H41 M16 19 L36 39 M36 19 L16 39" stroke="currentColor" stroke-width="2.5"/>' },
  { name: "Podbrezová", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", emblem: '<path d="M26 12 L39 19 V33 Q35 42 26 47 Q17 42 13 33 V19 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 18 V40 M18 29 H34" stroke="currentColor" stroke-width="3"/>' },
  { name: "Ružomberok", colors: ["#f4f4f2", "#2864a5"], colorNames: "Biela · Modrá", emblem: '<path d="M10 40 L22 19 L29 30 L36 15 L47 40 Z" fill="currentColor"/><path d="M17 40 L25 29 L31 36 L38 26 L45 40" fill="none" stroke="#2864a5" stroke-width="2"/>' },
  { name: "S. Bratislava", colors: ["#70c9ed", "#f4f4f2"], colorNames: "Svetlomodrá · Biela", emblem: '<path d="M12 42 V28 H19 V19 H25 V42 M27 42 V13 H34 V42 M36 42 V24 H43 V42" fill="none" stroke="currentColor" stroke-width="4"/><path d="M9 45 H47" stroke="currentColor" stroke-width="3"/>' },
  { name: "Skalica", colors: ["#279b55", "#f4f4f2"], colorNames: "Zelená · Biela", emblem: '<path d="M26 12 C18 23 14 29 14 36 A12 12 0 0 0 38 36 C38 29 34 23 26 12 Z" fill="currentColor"/><path d="M20 36 Q26 29 32 36" fill="none" stroke="#279b55" stroke-width="2.5"/>' },
  { name: "Trenčín", colors: ["#d92735", "#f4f4f2"], colorNames: "Červená · Biela", emblem: '<path d="M11 40 L18 22 L25 31 L33 16 L42 40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 43 H44 M21 36 H37" stroke="currentColor" stroke-width="3"/>' },
  { name: "Trnava", colors: ["#d92735", "#202328"], colorNames: "Červená · Čierna", emblem: '<circle cx="26" cy="29" r="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 15 L29 25 L40 25 L31 32 L34 43 L26 36 L18 43 L21 32 L12 25 L23 25 Z" fill="currentColor"/>' },
  { name: "Žilina", colors: ["#279b55", "#f2d52e"], colorNames: "Zelená · Žltá", emblem: '<path d="M26 12 L12 43 H40 Z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M26 19 V42 M18 34 H34 M21 27 H31" stroke="currentColor" stroke-width="3"/>' }
];

function crestMarkup(club, index) {
  const shieldShapes = [
    "M4 4 H48 V33 Q44 48 26 57 Q8 48 4 33 Z",
    "M5 4 H47 V36 L26 57 L5 36 Z",
    "M4 7 Q26 1 48 7 V34 Q43 49 26 56 Q9 49 4 34 Z",
    "M5 4 H47 V31 Q47 46 26 57 Q5 46 5 31 Z",
    "M4 4 H48 V37 L26 56 L4 37 Z",
    "M6 4 H46 V34 Q43 49 26 57 Q9 49 6 34 Z"
  ];
  const shield = shieldShapes[index % shieldShapes.length];
  const ink = index === 6 || index === 7 ? "#17324a" : "#17232d";
  return '<svg class="club-crest" viewBox="0 0 52 60" aria-hidden="true">' +
    '<defs><clipPath id="crest-' + index + '"><path d="' + shield + '"/></clipPath></defs>' +
    '<g clip-path="url(#crest-' + index + ')"><rect width="52" height="60" fill="' + club.colors[0] + '"/>' +
    '<path d="M26 0 H52 V60 H26 Z" fill="' + club.colors[1] + '"/>' +
    '<path d="M0 47 L52 17 V60 H0 Z" fill="rgba(0,0,0,.10)"/>' +
    '<g color="' + ink + '">' + club.emblem + '</g></g>' +
    '<path d="' + shield + '" fill="none" stroke="#e9eef0" stroke-width="2.2"/>' +
    '<path d="M5 5 H47" stroke="rgba(255,255,255,.55)" stroke-width="1"/></svg>';
}
firstLeagueClubData.forEach((club, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "club-option";
  button.innerHTML = `${crestMarkup(club, index)}<span class="club-name">${club.name}</span><span class="club-colors">${club.colorNames}</span><span class="league-arrow">›</span>`;
  button.addEventListener("click", () => {
    const selectedClub = { name: club.name, colors: club.colors, colorNames: club.colorNames, emblem: club.emblem, league: "1. Liga" };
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
