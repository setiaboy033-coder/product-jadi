const weekDiv = document.getElementById("week");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const rainToggle = document.getElementById("rainToggle");
const rainLabel = document.getElementById("rainLabel");
const badge = document.getElementById("badge");

let isRaining = JSON.parse(localStorage.getItem("rain-mode") || "false");

const rainReplacement = {
  "Jalan santai": "Jumping Jacks",
  "Jalan cepat": "High Knees",
  "Cardio ringan": "Mountain Climbers",
};

const program7Hari = [
  { day: "Hari 1", workouts: [
    { name: "Stretching", duration: "15 menit" },
    { name: "Jalan santai", duration: "20 menit" }
  ]},
  { day: "Hari 2", workouts: [
    { name: "Core ringan", sets: "3x", reps: "12x" },
    { name: "Squat / Push-up", sets: "3x", reps: "10–15x" }
  ]},
  { day: "Hari 3", workouts: [
    { name: "Yoga", duration: "20 menit" },
    { name: "Jalan cepat", duration: "20 menit" }
  ]},
  { day: "Hari 4", workouts: [
    { name: "Upper body", sets: "3x", reps: "12x" },
    { name: "Stretching", duration: "10 menit" }
  ]},
  { day: "Hari 5", workouts: [
    { name: "Core & Balance", sets: "3x", reps: "12x" },
    { name: "Cardio ringan", duration: "15 menit" }
  ]},
  { day: "Hari 6", workouts: [
    { name: "Full body", sets: "3x", reps: "12x" },
    { name: "Mobility", duration: "15 menit" }
  ]},
  { day: "Hari 7", workouts: [
    { name: "Recovery", duration: "20 menit" },
    { name: "Stretching santai", duration: "15 menit" }
  ]}
];

function loadState() {
  return JSON.parse(localStorage.getItem("ramadhan-progress") || "{}");
}

function saveState(state) {
  localStorage.setItem("ramadhan-progress", JSON.stringify(state));
}

function updateProgress() {
  const state = loadState();
  const total = program7Hari.reduce((sum, d) => sum + d.workouts.length, 0);
  const done = Object.values(state).filter(v => v).length;
  const percent = Math.round((done / total) * 100);

  progressFill.style.width = percent + "%";
  progressText.textContent = percent + "%";

  badge.style.display = percent === 100 ? "block" : "none";
}

function render() {
  const state = loadState();
  weekDiv.innerHTML = "";

  program7Hari.forEach((d, dayIndex) => {
    const dayEl = document.createElement("div");
    dayEl.className = "day";

    let html = `<div class="day-title">${d.day}</div>`;

    d.workouts.forEach((w, i) => {
      const key = `${dayIndex}-${i}`;
      const checked = state[key] ? "checked" : "";
      const replaced = isRaining && rainReplacement[w.name];
      const labelName = replaced ? rainReplacement[w.name] + " (Indoor)" : w.name;

      html += `
        <label class="workout">
          <div class="workout-left">
            <input type="checkbox" data-key="${key}" ${checked}>
            <span>${labelName}</span>
          </div>
          <div class="workout-info">
            ${w.duration ? w.duration : ""}
            ${w.sets ? w.sets + " set " : ""}
            ${w.reps ? w.reps : ""}
          </div>
        </label>
      `;
    });

    dayEl.innerHTML = html;
    weekDiv.appendChild(dayEl);
  });

  document.querySelectorAll("input[type='checkbox']").forEach(cb => {
    cb.addEventListener("change", e => {
      const key = e.target.dataset.key;
      const state = loadState();
      state[key] = e.target.checked;
      saveState(state);
      updateProgress();
    });
  });

  updateProgress();
  updateRainUI();
}

function updateRainUI() {
  if (isRaining) {
    rainToggle.classList.add("rain-active");
    rainLabel.textContent = "🌧️ Hujan";
  } else {
    rainToggle.classList.remove("rain-active");
    rainLabel.textContent = "☀️ Tidak Hujan";
  }
}

rainToggle.addEventListener("click", () => {
  isRaining = !isRaining;
  localStorage.setItem("rain-mode", JSON.stringify(isRaining));
  render();
});

render();
