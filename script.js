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

document.getElementById("new-career").addEventListener("click", () => {
  leagueMainPanel.hidden = false;
  leagueRegionsPanel.hidden = true;
  leagueScreen.hidden = false;
});

document.getElementById("league-back").addEventListener("click", () => {
  if (!leagueRegionsPanel.hidden) {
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
    showNotice(`${button.dataset.league} – výber klubov pripravujeme.`);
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
