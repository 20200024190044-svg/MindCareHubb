// ===============================
// MOOD TRACKER
// ===============================

const moodMessages = {
  "😊 Happy": `
    You are feeling Happy 😊 <br><br>
    Keep spreading positivity and enjoy the good moments. <br>
    Coping Tip: Share your happiness with others, stay active,
    and continue doing things you love.
  `,
  "😌 Calm": `
    You are feeling Calm 😌 <br><br>
    Peaceful moments are important for mental wellness. <br>
    Coping Tip: Practice mindfulness, deep breathing,
    and relaxing activities.
  `,
  "😔 Sad": `
    You are feeling Sad 😔 <br><br>
    It's okay to feel sad sometimes. Your feelings matter. <br>
    Coping Tip: Talk to someone you trust, listen to calming music,
    or write in your journal.
  `,
  "😡 Angry": `
    You are feeling Angry 😡 <br><br>
    Anger is natural, but managing it is important. <br>
    Coping Tip: Take deep breaths, go for a walk,
    or pause before reacting.
  `,
  "😴 Tired": `
    You are feeling Tired 😴 <br><br>
    Your body and mind may need rest. <br>
    Coping Tip: Drink water, rest, and get enough sleep.
  `
};
// Mood + Stress Mapping
const moodStressLevels = {
    "😊 Happy": 10,
    "😌 Calm": 5,
    "😔 Sad": 60,
    "😡 Angry": 90,
    "😴 Tired": 40
};

// Set Mood Function
function setMood(mood) {

    // Show selected mood
    document.getElementById("moodResult").innerText =
        `You are feeling: ${mood}`;

    // Get stress value from mood
    let stress = moodStressLevels[mood];

    // Update stress percentage text
    document.getElementById("stressValue").innerText = stress;

    // Update slider position automatically
    document.getElementById("stressRange").value = stress;
}

function setMood(mood) {
  const moodResult = document.getElementById("moodResult");
  moodResult.innerHTML =
    moodMessages[mood] || "Select a mood to see your message.";
}


// ===============================
// STRESS SLIDER
// ===============================

const stressRange = document.getElementById("stressRange");
const stressValue = document.getElementById("stressValue");

if (stressRange) {
  stressRange.addEventListener("input", () => {
    stressValue.textContent = stressRange.value;
  });
}


// ===============================
// MOTIVATION QUOTES BUTTON
// ===============================

const quotes = [
  "You are stronger than you think.",
  "Small steps every day lead to big changes.",
  "It’s okay to rest, not quit.",
  "Your mind deserves care too.",
  "Healing takes time—be patient with yourself.",
  "You are doing better than you think."
];

const quoteBtn = document.getElementById("quoteBtn");
const quoteBox = document.getElementById("quoteBox");

if (quoteBtn) {
  quoteBtn.addEventListener("click", () => {
    const randomQuote =
      quotes[Math.floor(Math.random() * quotes.length)];
    quoteBox.innerHTML = `"${randomQuote}"`;
  });
}


// ===============================
// SUPPORT BUTTON MESSAGE
// ===============================

const supportBtn = document.getElementById("supportBtn");
const supportMessage = document.getElementById("supportMessage");

const supportMessages = [
  "You are not alone. Someone cares about you 💙",
  "It’s okay to ask for help. That is strength.",
  "Your feelings are valid and important.",
  "Talking helps—reach out to someone you trust.",
  "You deserve support and kindness."
];

if (supportBtn) {
  supportBtn.addEventListener("click", () => {
    const msg =
      supportMessages[
        Math.floor(Math.random() * supportMessages.length)
      ];
    supportMessage.innerHTML = msg;
  });
}
const themeToggle = document.getElementById("themeToggle");

// Toggle Dark Mode
themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    // Change button text
    if (document.body.classList.contains("dark-mode")) {
        themeToggle.innerText = "☀️ Light Mode";
    } else {
        themeToggle.innerText = "🌙 Dark Mode";
    }
});
// Save Theme
themeToggle.addEventListener("click", () => {

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

// Load Saved Theme
window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {

        document.body.classList.add("dark-mode");

        themeToggle.innerText = "☀️ Light Mode";
    }
});
const breathText = document.getElementById("breathText");

function breathingGuide() {

    breathText.innerText = "Breathe In 🌿";

    setTimeout(() => {
        breathText.innerText = "Hold 😌";
    }, 4000);

    setTimeout(() => {
        breathText.innerText = "Breathe Out 💨";
    }, 6000);
}

// Start immediately
breathingGuide();

// Repeat every 8 seconds
setInterval(breathingGuide, 8000);
// Register User
