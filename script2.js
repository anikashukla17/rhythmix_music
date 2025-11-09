// Modal Elements
const signinBtn = document.querySelector(".signin-btn");
const signinModal = document.getElementById("signinModal");
const closeModal = document.getElementById("closeModal");
const songModal = document.getElementById("songModal");
const closeSongModal = document.getElementById("closeSongModal");

// Mood Grid Elements
const grid = document.getElementById("moodGrid");
const moodTitle = document.getElementById("moodTitle");
const songList = document.getElementById("songList");

// Mood Data & Songs (unchanged)
const moodData = [
  { mood: "Happy", lang: "Hindi", img: "assets/happy.jpg" },
  { mood: "Sad", lang: "English", img: "assets/sad.jpg" },
  { mood: "Chill", lang: "Lo-Fi", img: "assets/chill.jpg" },
  { mood: "Romantic", lang: "Hindi", img: "assets/romantic.jpg" },
  { mood: "Energetic", lang: "K-Pop", img: "assets/energetic.jpg" },
  { mood: "Moody", lang: "English", img: "assets/moody.jpg" },
];

const moodSongs = {
  Happy: [
    { title: "Love You Zindagi", file: "songs/happy/Love-You-Zindagi.mp3" },
    { title: "Phir Se Ud Chala", file: "songs/happy/Phir-Se-Ud-Chala.mp3" },
    { title: "Ilahi", file: "songs/happy/Ilahi.mp3" },
    { title: "Ude Dil Befikre", file: "songs/happy/Ude-Dil-Befikre.mp3" },
    { title: "Aaj Kal Zindagi", file: "songs/happy/Aaj-Kal-Zindagi.mp3" }
  ],
  Sad: [
    { title: "Someone Like You", file: "songs/sad/Someone Like You.mp3" },
    { title: "Let Her Go", file: "songs/sad/Let Her Go.mp3" },
    { title: "Fix You", file: "songs/sad/Fix You.mp3" },
    { title: "Still With You", file: "songs/sad/Still With You.mp3" },
    { title: "All I Want", file: "songs/sad/All I Want.mp3" }
  ],
  Chill: [
    { title: "Cool Breeze", file: "songs/chill/Cool-Breeze.mp3" },
    { title: "Lazy Afternoon", file: "songs/chill/Lazy-Afternoon.mp3" },
    { title: "Evening Walk", file: "songs/chill/Evening-Walk.mp3" },
    { title: "Mellow Thoughts", file: "songs/chill/Mellow-Thoughts.mp3" },
    { title: "Dreamscape", file: "songs/chill/Dreamscape.mp3" }
  ],
  Romantic: [
    { title: "Banjaara", file: "songs/romantic/Banjaara.mp3" },
    { title: "Tera Hone Laga Hoon", file: "songs/romantic/Tera-Hone-Laga-Hoon.mp3" },
    { title: "Tum Se Hi", file: "songs/romantic/Tum-Se-Hi.mp3" },
    { title: "Raabta", file: "songs/romantic/Raabta.mp3" },
    { title: "Jeene Laga Hoon", file: "songs/romantic/Jeene-Laga-Hoon.mp3" }
  ],
  Energetic: [
    { title: "Mic Drop", file: "songs/energetic/MIC Drop.mp3" },
    { title: "Fake Love", file: "songs/energetic/FAKE LOVE.mp3" },
    { title: "Idol", file: "songs/energetic/IDOL.mp3" },
    { title: "DNA", file: "songs/energetic/DNA.mp3" },
    { title: "Run BTS", file: "songs/energetic/Run BTS.mp3" }
  ],
  Moody: [
    { title: "Heather", file: "songs/moody/Heather.mp3" },
    { title: "Let Me Down Slowly", file: "songs/moody/Let-Me-Down-Slowly.mp3" },
    { title: "Lovely", file: "songs/moody/Lovely.mp3" },
    { title: "Falling", file: "songs/moody/Falling.mp3" },
    { title: "Traitor", file: "songs/moody/Traitor.mp3" }
  ]
};

// --- Modal Functionality ---

signinBtn.addEventListener("click", () => {
  signinModal.style.display = "flex";
});

closeModal.addEventListener("click", () => {
  signinModal.style.display = "none";
});

closeSongModal.addEventListener("click", () => {
  songModal.style.display = "none";
});

window.addEventListener("click", (event) => {
  if (event.target === signinModal) signinModal.style.display = "none";
  if (event.target === songModal) songModal.style.display = "none";
});

// Keyboard accessibility: close modals on Escape key
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (signinModal.style.display === "flex") signinModal.style.display = "none";
    if (songModal.style.display === "flex") songModal.style.display = "none";
  }
});

// --- Responsive UI Handler ---

function handleResponsiveUI() {
  const viewportWidth = window.innerWidth;

  // Responsive modal size toggle
  if (viewportWidth <= 768) {
    signinModal.classList.add("mobile-modal");
  } else {
    signinModal.classList.remove("mobile-modal");
  }

  // Example: Resize icons dynamically
  const icons = document.querySelectorAll(".icon"); // Add this class to your icon elements in HTML
  icons.forEach(icon => {
    if (viewportWidth <= 480) {
      icon.classList.add("icon-small");
    } else {
      icon.classList.remove("icon-small");
    }
  });
}

// Run once on load
handleResponsiveUI();
// Update on window resize
window.addEventListener("resize", handleResponsiveUI);

// --- Mood Cards Rendering ---

moodData.forEach(({ mood, lang, img }) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <img src="${img}" alt="${mood} mood" loading="lazy" />
    <div class="card-info">
      <div class="card-title">${mood} Vibes</div>
      <div class="card-subtitle">${lang} Songs</div>
    </div>
  `;
  card.addEventListener("click", () => openSongModal(mood));
  grid.appendChild(card);
});

function openSongModal(mood) {
  moodTitle.textContent = `${mood} Vibes`;
  songList.innerHTML = "";

  const songs = moodSongs[mood];
  if (songs && songs.length > 0) {
    songs.forEach(({ title, file }) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <p>${title}</p>
        <audio controls>
          <source src="${file}" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
      `;
      songList.appendChild(li);
    });
  } else {
    songList.innerHTML = "<p>No songs available for this mood.</p>";
  }

  songModal.style.display = "flex";
}
