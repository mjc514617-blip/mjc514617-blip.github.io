const hearts = document.getElementById("hearts");
const envelope = document.getElementById("envelope");
const letterButton = document.getElementById("letterButton");
const yesButton = document.getElementById("yesBtn");
const maybeButton = document.getElementById("maybeBtn");
const maybeResponse = document.getElementById("maybeResponse");
const celebration = document.getElementById("celebration");
const invitation = document.getElementById("invitation");
const backToQuestion = document.getElementById("backToQuestion");
const dateForm = document.getElementById("dateForm");
const dateChoice = document.getElementById("dateChoice");
const timeChoice = document.getElementById("timeChoice");
const timeTrigger = document.getElementById("timeTrigger");
const timePicker = document.getElementById("timePicker");
const timeOk = document.getElementById("timeOk");
const hourChoice = document.getElementById("hourChoice");
const minuteChoice = document.getElementById("minuteChoice");
const periodChoice = document.getElementById("periodChoice");
const chosenDate = document.getElementById("chosenDate");
const chosenDateText = document.getElementById("chosenDateText");
const chosenTimeText = document.getElementById("chosenTimeText");
const activityForm = document.getElementById("activityForm");
const chosenActivity = document.getElementById("chosenActivity");
const chosenActivityText = document.getElementById("chosenActivityText");
const customActivityWrap = document.getElementById("customActivityWrap");
const customActivity = document.getElementById("customActivity");
const editChoices = document.getElementById("editChoices");
const planHeading = document.getElementById("planHeading");
const responseForm = document.getElementById("responseForm");
const responseDate = document.getElementById("responseDate");
const responseTime = document.getElementById("responseTime");
const responseActivity = document.getElementById("responseActivity");
const responseStatus = document.getElementById("responseStatus");
const responseSubmit = responseForm.querySelector("button[type='submit']");
const finalConfirmation = document.getElementById("finalConfirmation");
const keepsakeDate = document.getElementById("keepsakeDate");
const keepsakeTime = document.getElementById("keepsakeTime");
const keepsakeActivity = document.getElementById("keepsakeActivity");
const keepsakeNote = document.getElementById("keepsakeNote");
const savePlanButton = document.getElementById("savePlanButton");
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

const today = new Date();
dateChoice.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

for (let hour = 1; hour <= 12; hour += 1) {
  hourChoice.add(new Option(String(hour), String(hour).padStart(2, "0")));
}
for (let minute = 0; minute <= 59; minute += 1) {
  minuteChoice.add(new Option(String(minute).padStart(2, "0"), String(minute).padStart(2, "0")));
}

activityForm.addEventListener("change", (event) => {
  if (event.target.name !== "activity") return;
  const isCustom = event.target.value === "Something else";
  customActivityWrap.classList.toggle("hidden", !isCustom);
  customActivity.required = isCustom;
  if (isCustom) customActivity.focus();
});

document.querySelectorAll("img[data-fallback]").forEach((image) => {
  image.addEventListener("error", () => {
    image.closest(".photo-placeholder").classList.add("image-missing");
  });
});

letterButton.addEventListener("click", () => {
  const isOpen = envelope.classList.toggle("open");
  letterButton.setAttribute("aria-expanded", String(isOpen));
  letterButton.textContent = isOpen ? "Close the letter " : "Open the letter ";
  letterButton.insertAdjacentHTML("beforeend", '<span aria-hidden="true">→</span>');
  document.getElementById("letterPaper").setAttribute("aria-hidden", String(!isOpen));
});

timeTrigger.addEventListener("click", () => {
  const isOpen = timePicker.classList.toggle("hidden") === false;
  timeTrigger.setAttribute("aria-expanded", String(isOpen));
});

timeOk.addEventListener("click", () => {
  const hour = Number(hourChoice.value);
  const minute = minuteChoice.value;
  const period = periodChoice.value;
  let hour24 = hour;
  if (period === "PM" && hour !== 12) hour24 += 12;
  if (period === "AM" && hour === 12) hour24 = 0;
  timeChoice.value = `${String(hour24).padStart(2, "0")}:${minute}`;
  timeTrigger.textContent = `${hour}:${minute} ${period} `;
  timeTrigger.insertAdjacentHTML("beforeend", '<span aria-hidden="true">⌄</span>');
  timePicker.classList.add("hidden");
  timeTrigger.setAttribute("aria-expanded", "false");
});

maybeButton.addEventListener("click", () => {
  const moves = [
    { x: 0, y: -58 },
    { x: 88, y: -24 },
    { x: 78, y: 72 },
    { x: -35, y: 108 },
    { x: -85, y: 24 }
  ];
  const moveIndex = Number(maybeButton.dataset.moves || 0);
  const move = moves[moveIndex % moves.length];
  maybeButton.dataset.moves = String(moveIndex + 1);
  maybeButton.classList.remove("playful");
  maybeButton.style.setProperty("--dodge-x", `${move.x}px`);
  maybeButton.style.setProperty("--dodge-y", `${move.y}px`);
  maybeButton.classList.add("dodging");
  maybeResponse.textContent = "Hehe, that button is walking away in style 🙈";
  maybeButton.textContent = "Nope, try again 🙈";
});

function resetMaybeButton() {
  maybeButton.classList.remove("dodging", "playful");
  maybeButton.style.removeProperty("--dodge-x");
  maybeButton.style.removeProperty("--dodge-y");
  maybeButton.dataset.moves = "0";
  maybeButton.textContent = "No, I wouldn't";
  maybeResponse.textContent = "";
}

yesButton.addEventListener("click", () => {
  resetMaybeButton();
  invitation.classList.add("hidden");
  celebration.classList.remove("hidden");
  celebration.querySelector(".reveal").classList.add("visible");
  celebration.scrollIntoView({ behavior: "smooth", block: "start" });
  for (let index = 0; index < 28; index += 1) {
    window.setTimeout(createHeart, index * 90);
  }
});

backToQuestion.addEventListener("click", () => {
  celebration.classList.add("hidden");
  invitation.classList.remove("hidden");
  invitation.scrollIntoView({ behavior: "smooth", block: "center" });
});

dateForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!dateChoice.value || !timeChoice.value) {
    dateForm.reportValidity();
    timeTrigger.classList.add("needs-time");
    return;
  }
  const selectedDate = new Date(`${dateChoice.value}T00:00:00`);
  const formattedDate = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  }).format(selectedDate);
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit"
  }).format(new Date(`2000-01-01T${timeChoice.value}`));

  chosenDateText.textContent = formattedDate;
  chosenTimeText.textContent = formattedTime;
  responseDate.value = formattedDate;
  responseTime.value = formattedTime;
  dateForm.classList.add("hidden");
  chosenDate.classList.remove("hidden");
  activityForm.classList.remove("hidden");
  editChoices.classList.remove("hidden");
  responseForm.classList.add("hidden");
});

activityForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedOption = activityForm.elements.activity.value;
  const selectedActivity = selectedOption === "Something else"
    ? customActivity.value.trim()
    : selectedOption;
  if (!selectedActivity) {
    customActivity.reportValidity();
    return;
  }
  chosenActivityText.textContent = selectedActivity;
  responseActivity.value = selectedActivity;
  activityForm.classList.add("hidden");
  chosenActivity.classList.remove("hidden");
  planHeading.classList.remove("hidden");
  responseForm.classList.remove("hidden");
});

responseForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  responseStatus.textContent = "Sending your date plan…";
  responseStatus.className = "response-status";
  responseSubmit.disabled = true;

  try {
    const result = await fetch(responseForm.action, {
      method: "POST",
      body: new FormData(responseForm),
      headers: { Accept: "application/json" }
    });

    if (!result.ok) {
      throw new Error(`Form submission failed with status ${result.status}`);
    }

    responseStatus.textContent = "Sent successfully — your date plan is on its way ♡";
    responseStatus.classList.add("success");
    keepsakeDate.textContent = responseDate.value;
    keepsakeTime.textContent = responseTime.value;
    keepsakeActivity.textContent = responseActivity.value;
    keepsakeNote.textContent = document.getElementById("responseMessage").value.trim();
    keepsakeNote.classList.toggle("hidden", !keepsakeNote.textContent);
    finalConfirmation.classList.remove("hidden");
  } catch (error) {
    console.error("Unable to send the date plan.", error);
    responseStatus.textContent = "We couldn’t send it right now. Please try again.";
    responseStatus.classList.add("error");
  } finally {
    responseSubmit.disabled = false;
  }
});

savePlanButton.addEventListener("click", () => window.print());

editChoices.addEventListener("click", () => {
  dateForm.classList.remove("hidden");
  chosenDate.classList.add("hidden");
  activityForm.classList.add("hidden");
  chosenActivity.classList.add("hidden");
  editChoices.classList.add("hidden");
  planHeading.classList.add("hidden");
  responseForm.classList.add("hidden");
  responseStatus.textContent = "";
  finalConfirmation.classList.add("hidden");
  keepsakeNote.textContent = "";
  keepsakeNote.classList.add("hidden");
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.setAttribute("aria-pressed", "true");
      musicLabel.textContent = "pause our song";
    } catch {
      musicLabel.textContent = "add audio/our-song.mp3";
    }
  } else {
    music.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "play our song";
  }
});

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["♡", "♥", "✦", "·"][Math.floor(Math.random() * 4)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  hearts.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
window.setInterval(createHeart, 1200);
