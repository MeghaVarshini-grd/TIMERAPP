// Timer data
const timers = {
  eggs: [
    { name: "Runny yolk", minutes: 3, message: "🥚 Your runny yolk eggs are ready!" },
    { name: "Soft boiled", minutes: 8, message: "🥚 Soft boiled eggs are ready!" },
    { name: "Classic hard-boiled", minutes: 10, message: "🥚 Hard-boiled eggs are ready!" },
    { name: "Very firm", minutes: 13, message: "🥚 Very firm eggs are ready!" }
  ],
  tea: [
    { name: "Green tea", minutes: 2, message: "🍵 Green tea is perfectly brewed!" },
    { name: "White tea", minutes: 3, message: "🍵 White tea is ready!" },
    { name: "Oolong tea", minutes: 3, message: "🍵 Oolong tea is ready!" },
    { name: "Black tea", minutes: 5, message: "🍵 Black tea is ready!" },
    { name: "Herbal tea", minutes: 10, message: "🍵 Herbal tea is ready!" }
  ]
};

// Render preset buttons
function renderButtons() {
  const eggDiv = document.getElementById("egg-buttons");
  const teaDiv = document.getElementById("tea-buttons");

  if (eggDiv) {
    timers.eggs.forEach(t => {
      const btn = document.createElement("button");
      btn.textContent = `${t.name} (${t.minutes}m)`;
      btn.onclick = () => goToTimerPreset(0, t.minutes, 0, t.message);
      eggDiv.appendChild(btn);
    });
  }

  if (teaDiv) {
    timers.tea.forEach(t => {
      const btn = document.createElement("button");
      btn.textContent = `${t.name} (${t.minutes}m)`;
      btn.onclick = () => goToTimerPreset(0, t.minutes, 0, t.message);
      teaDiv.appendChild(btn);
    });
  }
}

// Toggle hidden sections
function toggleCategory(id) {
  const section = document.getElementById(id);
  section.classList.toggle("hidden");
}

// Custom timer
function goToTimer() {
  const h = document.getElementById("hours").value || 0;
  const m = document.getElementById("minutes").value || 0;
  const s = document.getElementById("seconds").value || 0;
  const msg = "⏰ Custom timer finished!";
  window.location.href = `timer.html?hours=${h}&minutes=${m}&seconds=${s}&message=${encodeURIComponent(msg)}`;
}

// Preset timers
function goToTimerPreset(h, m, s, msg) {
  window.location.href = `timer.html?hours=${h}&minutes=${m}&seconds=${s}&message=${encodeURIComponent(msg)}`;
}

// ---------------- Timer Page Logic ----------------
let timer = null;
let timeLeft = 0;

function formatTime(seconds) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function startTimer(h, m, s, msg) {
  const display = document.getElementById("time-display");
  const popup = document.getElementById("popup");
  const popupMessage = document.getElementById("popup-message");
  const alarm = document.getElementById("alarm-sound");

  timeLeft = h * 3600 + m * 60 + s;
  display.textContent = formatTime(timeLeft);
  clearInterval(timer);
  popup.classList.add("hidden");

  timer = setInterval(() => {
    if (timeLeft <= 0) {
      clearInterval(timer);
      popupMessage.textContent = msg;
      popup.classList.remove("hidden");
      alarm.play();
    } else {
      timeLeft--;
      display.textContent = formatTime(timeLeft);
    }
  }, 1000);
}

function closePopup() {
  const popup = document.getElementById("popup");
  const alarm = document.getElementById("alarm-sound");
  popup.classList.add("hidden");
  alarm.pause();
  alarm.currentTime = 0;
}

// Parse URL params
function checkURL() {
  const params = new URLSearchParams(window.location.search);
  const h = parseInt(params.get("hours")) || 0;
  const m = parseInt(params.get("minutes")) || 0;
  const s = parseInt(params.get("seconds")) || 0;
  const msg = params.get("message") || "⏰ Time’s up!";

  if (h > 0 || m > 0 || s > 0) {
    startTimer(h, m, s, msg);
  }
}

// Run correct setup depending on page
if (window.location.pathname.includes("input.html")) {
  window.onload = renderButtons;
}
if (window.location.pathname.includes("timer.html")) {
  window.onload = checkURL;
}
