
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");


// =================================
// SECTION NAVIGATION
// =================================

function showSection(sectionId) {

  const sections = document.querySelectorAll(".screen");

  sections.forEach(section => {
    section.classList.add("hidden");
  });

  document.getElementById(sectionId).classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// =================================
// START BIRTHDAY SURPRISE
// =================================

async function startSurprise() {

  showSection("birthday");

  try {

    await music.play();

    musicBtn.textContent = "🎵 Music ON";

  } catch (error) {

    musicBtn.textContent = "🎵 Play Music";

  }

  createHearts();

}


// =================================
// MUSIC CONTROL
// =================================

async function toggleMusic() {

  if (music.paused) {

    try {

      await music.play();

      musicBtn.textContent = "🎵 Music ON";

    } catch (error) {

      musicBtn.textContent = "🎵 Play Music";

    }

  } else {

    music.pause();

    musicBtn.textContent = "🔇 Music OFF";

  }

}


// =================================
// FLOATING HEARTS
// =================================

function createHearts() {

  const container = document.getElementById("hearts");

  const heart = document.createElement("span");

  heart.className = "heart-particle";

  heart.textContent = ["❤️", "💕", "💗", "✨"][
    Math.floor(Math.random() * 4)
  ];

  heart.style.left = Math.random() * 100 + "vw";

  heart.style.fontSize = (15 + Math.random() * 20) + "px";

  heart.style.animationDuration = (5 + Math.random() * 4) + "s";

  container.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9500);

}

setInterval(createHearts, 800);


// =================================
// LOVE LETTER PHOTO REVEAL
// =================================

function openMemory(button) {

  const card = button.closest(".memory-card");

  const reveal = card.querySelector(".memory-reveal");

  // Prevent opening the same letter twice
  if (!reveal.hidden) {
    return;
  }

  // Hide closed envelope
  button.style.display = "none";

  // Reveal photo and romantic quote
  reveal.hidden = false;

  // Floating heart animation
  for (let i = 0; i < 8; i++) {

    setTimeout(() => {
      createHearts();
    }, i * 150);

  }

}


// =================================
// FINAL CELEBRATION
// =================================

function celebrate() {

  showSection("birthday");

  for (let i = 0; i < 20; i++) {

    setTimeout(createHearts, i * 100);

  }

}
