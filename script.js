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

document.getElementById("new-career").addEventListener("click", () => {
  showNotice("Vytváranie novej kariéry pripravujeme.");
});

document.getElementById("continue-career").addEventListener("click", () => {
  showNotice("Zatiaľ nemáš uloženú žiadnu kariéru.");
});

document.getElementById("settings").addEventListener("click", () => {
  showNotice("Nastavenia budú dostupné v ďalšej aktualizácii.");
});
