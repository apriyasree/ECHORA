const categoryInfo = {
  "Movies": {
    icon: "🎬",
    desc: "Search using details you remember — cast, director, genre, release year or other clues.",
    chips: ["Cast & crew", "Genre", "Release year", "Reviews"],
    screen: "Find your next film"
  },

  "Series": {
    icon: "📺",
    desc: "Explore shows using mood filters, episode details, genres and rating trends.",
    chips: ["Mood mixer", "Episodes", "Rating graph", "Recommendations"],
    screen: "Explore a new series"
  },

  "Anime": {
    icon: "🌸",
    desc: "Discover anime by title, voice cast, studio, genre and release year; explore connected stories.",
    chips: ["Voice cast", "Studio", "Viewing options", "Related stories"],
    screen: "Your anime discovery"
  },

  "Music": {
    icon: "🎧",
    desc: "Discover music by artist, region, style, popularity and mood. Organise your own library.",
    chips: ["Artist", "Place", "Style", "Mood mixer"],
    screen: "Find your next sound"
  },

  "Gaming": {
    icon: "🎮",
    desc: "Find games connected to movies, series and anime, preview them and continue to official platforms.",
    chips: ["Related games", "Trailers", "Rate games", "Play elsewhere"],
    screen: "Discover a related game"
  },

  "Performing Arts": {
    icon: "🎭",
    desc: "Explore events, launches, news, creator updates and community posts from every category.",
    chips: ["Events", "News feed", "Reminders", "Creators"],
    screen: "What's happening live"
  }
};

const $ = id => document.getElementById(id);

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");

  setTimeout(() => el.classList.remove("show"), 2200);
}


// CATEGORY SELECTION

document.querySelectorAll(".category").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".category").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");

    const name = button.dataset.category;
    const info = categoryInfo[name];

    $("categoryTitle").textContent = name;
    $("categoryDescription").textContent = info.desc;
    $("categoryIcon").textContent = info.icon;
    $("screenTitle").textContent = info.screen;

    $("categoryChips").innerHTML =
      info.chips.map(chip => `<span>${chip}</span>`).join("");
  });
});


// MOOD MIXER

const moodIdeas = {
  Dreamy: [
    "Soft melodies and ambient sounds",
    "Try a calm, atmospheric playlist."
  ],

  Energetic: [
    "Upbeat rhythms and lively beats",
    "Try a high-energy playlist for a boost."
  ],

  Cinematic: [
    "Orchestral and dramatic soundscapes",
    "Try a soundtrack-style listening mix."
  ]
};

document.querySelectorAll(".mood").forEach(button => {
  button.addEventListener("click", () => {

    document.querySelectorAll(".mood").forEach(b =>
      b.classList.remove("selected")
    );

    button.classList.add("selected");

    const [title, desc] = moodIdeas[button.dataset.mood];

    $("moodResult").innerHTML = `
      <span>✨ YOUR ${button.dataset.mood.toUpperCase()} MIX</span>
      <b>${title}</b>
      <small>${desc}</small>
    `;
  });
});


// RESET MOOD

$("resetMood").addEventListener("click", () => {

  document.querySelectorAll(".mood").forEach(b =>
    b.classList.remove("selected")
  );

  $("moodResult").innerHTML = `
    <span>✨ YOUR MIX</span>
    <b>Choose a mood to begin</b>
    <small>Your personalised suggestions will appear here.</small>
  `;
});


// SAVE SAMPLE MUSIC CREATION

$("saveMix").addEventListener("click", () => {

  $("saveMessage").textContent =
    "Sample saved locally for this demo.";

  toast("Your sample creation is saved in this demo.");
});


// SEARCH

$("searchBtn").addEventListener("click", () => {

  const q = $("searchInput").value.trim();

  $("searchHint").textContent = q
    ? `Demo search: showing the idea for “${q}”. A real version would search a content database.`
    : "Type something to search.";
});

$("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    $("searchBtn").click();
  }
});


// WORLD MAP DISCOVERY

$("placeSelect").addEventListener("change", e => {

  const place = e.target.value;

  $("placeResult").textContent = place
    ? `Explore regional movies, music, series and anime connected with ${place}. This is sample demo content.`
    : "Your regional discoveries will appear here.";
});


// EVENT REMINDERS

document.querySelectorAll(".remind").forEach(button => {

  button.addEventListener("click", () => {

    button.textContent =
      button.textContent === "Remind me"
        ? "Reminder set ✓"
        : "Remind me";

    toast(
      button.textContent === "Reminder set ✓"
        ? "Demo reminder enabled."
        : "Demo reminder turned off."
    );
  });
});


// REVIEW FORM

$("reviewForm").addEventListener("submit", e => {

  e.preventDefault();

  const title = $("reviewTitle").value.trim();
  const rating = $("rating").value;
  const spoiler = $("spoiler").checked;

  $("reviewMessage").textContent =
    `Demo review for “${title}” submitted with ${rating}/5 stars${spoiler ? " (spoiler warning added)" : ""}. It is only shown in this preview.`;

  e.target.reset();

  toast("Sample review submitted.");
});


// MY LIBRARY BUTTON

$("profileBtn").addEventListener("click", () => {

  toast("Your personal library preview will be part of the full version.");

});