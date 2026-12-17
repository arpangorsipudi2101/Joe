
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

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

function celebrate() {
  showSection("birthday");

  for (let i = 0; i < 20; i++) {
    setTimeout(createHearts, i * 100);
  }
}
