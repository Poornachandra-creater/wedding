const weddingDate = new Date("2026-12-30T10:15:00+05:30");

const units = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

function setUnit(element, value, length) {
  if (element) {
    element.textContent = String(value).padStart(length, "0");
  }
}

function updateCountdown() {
  const remaining = Math.max(0, weddingDate.getTime() - Date.now());
  const totalSeconds = Math.floor(remaining / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  setUnit(units.days, days, 3);
  setUnit(units.hours, hours, 2);
  setUnit(units.minutes, minutes, 2);
  setUnit(units.seconds, seconds, 2);
}

updateCountdown();
window.setInterval(updateCountdown, 1000);
