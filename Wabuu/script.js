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
const dateVideo = document.getElementById("dateVideo");
const dateVideoToggle = document.getElementById("dateVideoToggle");
const dateVideoIcon = document.getElementById("dateVideoIcon");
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
const musicNote = document.getElementById("musicNote");
const memoryDialog = document.getElementById("memoryDialog");
const memoryDialogClose = document.getElementById("memoryDialogClose");
const memoryDialogPhoto = document.getElementById("memoryDialogPhoto");
const memoryDialogImage = document.getElementById("memoryDialogImage");
const memoryDialogStory = document.querySelector(".memory-dialog-story");
const memoryDialogNumber = document.getElementById("memoryDialogNumber");
const memoryDialogTitle = document.getElementById("memoryDialogTitle");
const memoryDialogText = document.getElementById("memoryDialogText");
const memoryPrevious = document.getElementById("memoryPrevious");
const memoryNext = document.getElementById("memoryNext");

// Personalize each longer story here with the real memory behind its photo.
const memories = [
  {
    image: "images/memory-01.jpg",
    alt: "Our first photobooth and birthday memory",
    title: "The World That Lingers",
    photoAspectRatio: "563 / 788",
    story: `This remains one of those cherished memories I will always look back upon with the warmest smile. It was far more than an ordinary day, it was my birthday and simply by being there, you made it infinitely more special.

It was our very first time stepping into a photobooth together, and though they are just a few small snapshots, they captured something I will forever hold dear: a fleeting moment of us laughing, smiling, and simply delighting in each other’s company.

I never imagined a handful of photographs could carry so much meaning, yet these will always remind me of the profound happiness I felt that day. Looking back, I am grateful not only for the birthday memories themselves, but even more so that I had the privilege of sharing them with you.

Little did we know that this very first photobooth would be followed by so many more. From lighthearted poses to genuine smiles, every photograph holds a cherished memory I will forever treasure.

If I were given the chance to relive that day, I would still choose to spend every moment of it with you.`
  },
  {
    image: "images/memory-02.jpg",
    alt: "A favorite memory together outdoors",
    title: "Our Little World, Our Own Pace",
    photoAspectRatio: "3 / 4",
    story: `There is something remarkable about being with you that makes everything else feel effortlessly less important. Whenever we are together, the noise of the outside world fades away, leaving me free to simply savor the present moment. Regardless of where we go, what we do, or how much time we have, even the simplest moments become treasures worth keeping.

Looking back at these photographs reminds me how wonderful it is to have someone with whom I can share both the grand milestones and the quiet details of life. The spontaneous laughter, the peaceful silences, the small adventures, and even the moments spent doing nothing at all become extraordinary simply because I am experiencing them beside you.

That is what I cherish most about us, we have never needed elaborate plans or distant destinations to create lasting memories. Often, all we truly require is each other’s company, a quiet stretch of time, and the freedom to move through life at our own unhurried pace.

Wherever life may lead us, my dearest hope is that we never lose this quiet sanctuary we have built together, a place where we can be wholly ourselves, gather lighthearted memories, find joy in the simplest things, and continue choosing one another every step of the way.

For at the end of the day, it has never truly been about where we are it has always been about being there with you.💚`
  },
  {
    image: "images/memory-03.jpg",
    alt: "You holding a flower on our anniversary",
    title: "A Flower, A Day, and You 🌷",
    photoAspectRatio: "941 / 1672",
    story: `There is something about this day that will forever hold a sacred place in my heart. Another anniversary, another cherished chapter added to our story, and another quiet reminder of how fortunate I am to have you by my side.

Seeing you holding that flower makes this photograph all the more precious to me. It was such an effortless, simple moment, yet whenever I look upon it, I am reminded of how radiant that day truly was and how deeply I treasured sharing it with you.

At times, I find myself wishing I could pause moments like these, if only to linger a little longer and take everything in—your smile, the quiet details, the warmth of being together, and the joy of celebrating another year of us.

As the years unfold, my dearest hope is that we continue to find reasons to celebrate, appreciate, and cherish one another in all the subtle ways that matter most. While I cannot know all that the future holds, I know with certainty that creating more memories with you is something I will forever look forward to.

The flower may eventually fade, yet the memory of that day and the profound happiness of sharing it with you will remain etched in my heart forever. 💚💚💚`
  },
  {
    image: "images/memory-04.jpg",
    alt: "A photo from our next date, to be added",
    title: "Here's to All the Ones Still to Come",
    photoAspectRatio: null,
    story: `There is still so much waiting for us beyond these cherished memories. New places to discover, flavors to savor, photographs to capture, laughter to share, and countless moments that will one day become stories we look back upon with a smile.

Perhaps, by the time you are reading these words, we will have already created another beautiful memory together. A new day to hold dear, another quiet adventure woven into our story, and one more reason to be endlessly grateful that we have one another.

My wish is for this little space to be far more than a mere archive of the past. I hope it remains a living home where we continue adding pieces of our story one date, one adventure, and one radiant moment at a time.

When our next unhurried date unfolds, I hope we can return here, look through the photographs we captured, reminisce over the laughter we shared, and add yet another chapter to this collection.

While I may not know the exact shape our upcoming memories will take, my heart is already eager to create them alongside you.

These pages await our next little adventure, and it is my dearest hope that we will have endless reasons to return and fill them.

Here is to today, to tomorrow, and to all the extraordinary moments still patiently waiting for us.`
  }
];
let activeMemoryIndex = 0;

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

memoryDialogImage.addEventListener("load", () => {
  memoryDialogPhoto.classList.remove("image-missing");
});
memoryDialogImage.addEventListener("error", () => {
  memoryDialogPhoto.classList.add("image-missing");
});

function showMemory(index) {
  const dialogWasOpen = memoryDialog.open;
  activeMemoryIndex = (index + memories.length) % memories.length;
  const memory = memories[activeMemoryIndex];
  const hasLongStory = memory.story.includes("\n\n");
  memoryDialog.classList.toggle("show-long-story", hasLongStory);
  memoryDialog.classList.toggle("show-full-frame", Boolean(memory.photoAspectRatio));
  memoryDialogPhoto.classList.toggle("show-full-frame", Boolean(memory.photoAspectRatio));
  memoryDialogPhoto.style.aspectRatio = memory.photoAspectRatio || "";
  memoryDialogPhoto.classList.remove("image-missing");
  memoryDialogImage.src = memory.image;
  memoryDialogImage.alt = memory.alt;
  memoryDialogTitle.textContent = memory.title;
  memoryDialogNumber.textContent = `A MEMORY TO KEEP · 0${activeMemoryIndex + 1}`;
  memoryDialogText.textContent = memory.story;
  memoryPrevious.disabled = activeMemoryIndex === 0;
  memoryNext.disabled = activeMemoryIndex === memories.length - 1;
  if (dialogWasOpen) memoryDialogTitle.focus({ preventScroll: true });
  memoryDialog.showModal();
  memoryDialog.scrollTop = 0;
  memoryDialogStory.scrollTop = 0;
  requestAnimationFrame(() => {
    if (!memoryDialog.open) return;
    memoryDialog.scrollTop = 0;
    memoryDialogStory.scrollTop = 0;
  });
}

document.querySelectorAll(".memory-open").forEach((button) => {
  button.addEventListener("click", () => showMemory(Number(button.dataset.memoryIndex)));
});

memoryDialogClose.addEventListener("click", () => memoryDialog.close());
memoryPrevious.addEventListener("click", () => {
  if (activeMemoryIndex > 0) showMemory(activeMemoryIndex - 1);
});
memoryNext.addEventListener("click", () => {
  if (activeMemoryIndex < memories.length - 1) showMemory(activeMemoryIndex + 1);
});
memoryDialog.addEventListener("click", (event) => {
  if (event.target === memoryDialog) memoryDialog.close();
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
  maybeResponse.textContent = "Hehe, looks like the \"No\" button has other plans. 🙈 Maybe it's a little sign that we're meant to say yes? HAHAHA!";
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
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    dateVideo.play().catch((error) => {
      console.error("Unable to start the date video.", error);
    });
  }
  celebration.scrollIntoView({ behavior: "smooth", block: "start" });
  for (let index = 0; index < 28; index += 1) {
    window.setTimeout(createHeart, index * 90);
  }
});

backToQuestion.addEventListener("click", () => {
  dateVideo.pause();
  celebration.classList.add("hidden");
  invitation.classList.remove("hidden");
  invitation.scrollIntoView({ behavior: "smooth", block: "center" });
});

function updateDateVideoControl(isPlaying) {
  dateVideoToggle.setAttribute("aria-pressed", String(isPlaying));
  dateVideoToggle.setAttribute("aria-label", isPlaying ? "Pause date video" : "Play date video");
  dateVideoToggle.title = isPlaying ? "Pause date video" : "Play date video";
  dateVideoIcon.textContent = isPlaying ? "Ⅱ" : "▶";
}

dateVideo.addEventListener("play", () => updateDateVideoControl(true));
dateVideo.addEventListener("pause", () => updateDateVideoControl(false));
dateVideo.addEventListener("error", () => {
  dateVideo.closest(".date-photo").classList.add("video-error");
  dateVideoToggle.disabled = true;
  dateVideoToggle.setAttribute("aria-label", "Date video could not be loaded");
  dateVideoToggle.title = "Date video could not be loaded";
});
async function toggleDateVideo() {
  if (dateVideo.paused) {
    try {
      await dateVideo.play();
    } catch (error) {
      console.error("Unable to play the date video.", error);
    }
  } else {
    dateVideo.pause();
  }
}

dateVideo.addEventListener("click", toggleDateVideo);
dateVideoToggle.addEventListener("click", toggleDateVideo);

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

function updateMusicState(isPlaying) {
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
  musicToggle.setAttribute("aria-label", isPlaying ? "Pause optional background music" : "Play optional background music");
  musicLabel.textContent = isPlaying ? "pause our song" : "play our song";
  musicNote.hidden = !isPlaying;
}

music.addEventListener("play", () => updateMusicState(true));
music.addEventListener("pause", () => updateMusicState(false));

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
    } catch {
      musicLabel.textContent = "add audio/our-song.mp3";
      musicToggle.setAttribute("aria-label", "Add audio/our-song.mp3 to enable background music");
    }
  } else music.pause();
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
