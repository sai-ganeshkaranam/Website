/* ═══════════════════════════════════════════════
   Happy Birthday Harshi Akka — script.js
═══════════════════════════════════════════════ */

/* ── DOM refs ── */
const loginBtn        = document.getElementById("loginBtn");
const dobInput        = document.getElementById("dob");
const errorMsg        = document.getElementById("errorMsg");
const loginScreen     = document.getElementById("loginScreen");

const mainContent     = document.getElementById("mainContent");
const heroParticles   = document.getElementById("heroParticles");

const lastSurpriseBtn = document.getElementById("lastSurpriseBtn");
const videoModal      = document.getElementById("videoModal");
const closeVideoBtn   = document.getElementById("closeVideoBtn");
const surpriseVideo   = document.getElementById("surpriseVideo");

const music           = document.getElementById("bgMusic");

/* ── Music setup ── */
music.volume = 0.5;

window.addEventListener("load", () => {
  music.play().catch(() => {});
});

document.addEventListener("click", () => {
  music.muted = false;
  music.play().catch(() => {});
}, { once: true });

/* ── Auto-format DOB input as dd-mm-yyyy ── */
dobInput.addEventListener("input", () => {
  let v = dobInput.value.replace(/\D/g, "");
  if (v.length > 2) v = v.slice(0, 2) + "-" + v.slice(2);
  if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
  dobInput.value = v.slice(0, 10);
});

/* ── LOGIN ── */
loginBtn.addEventListener("click", attemptLogin);
dobInput.addEventListener("keypress", e => { if (e.key === "Enter") attemptLogin(); });

function attemptLogin() {
  const dob = dobInput.value.trim();
  if (dob === "23-06-2001") {
    loginScreen.classList.add("fade-out");
    setTimeout(() => {
      loginScreen.classList.add("hidden");
      music.muted = false;
      music.play().catch(() => {});
      showMain();
    }, 500);
  } else {
    errorMsg.textContent = "Oops! That's not right 💔";
    dobInput.classList.add("shake");
    setTimeout(() => dobInput.classList.remove("shake"), 500);
  }
}

/* ── SHOW MAIN (hero is now the landing section) ── */
function showMain() {
  mainContent.classList.remove("hidden");

  /* fire all celebration effects inside the hero section */
  launchConfetti();
  launchBalloons();
  launchFireworks();
  launchGlitter();

  /* start typewriter when user scrolls to the message section */
  startTypewriter();
}

/* ══════════════════════════════════════════════
   CELEBRATION EFFECTS
   All particles are appended to heroParticles (position: absolute inside hero)
══════════════════════════════════════════════ */

/* 🎉 Confetti shower */
function launchConfetti() {
  const emojis = ["🎉", "🎊", "💗", "✨", "🩷", "⭐", "🌸"];
  for (let i = 0; i < 55; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = Math.random() * 100 + "%";
      el.style.fontSize = (14 + Math.random() * 16) + "px";
      el.style.animationDuration = (2 + Math.random() * 2) + "s";
      el.style.animationDelay = "0s";
      heroParticles.appendChild(el);
      setTimeout(() => el.remove(), 4500);
    }, i * 60);
  }
}

/* 🎈 Balloons rising */
function launchBalloons() {
  const types = ["🎈", "🎈", "🩷", "🎀"];
  for (let i = 0; i < 14; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "balloon";
      el.innerText = types[Math.floor(Math.random() * types.length)];
      el.style.left = (5 + Math.random() * 90) + "%";
      el.style.fontSize = (28 + Math.random() * 20) + "px";
      el.style.animationDuration = (4 + Math.random() * 3) + "s";
      heroParticles.appendChild(el);
      setTimeout(() => el.remove(), 8000);
    }, i * 200);
  }
}

/* ✨ Glitter stars burst from center */
function launchGlitter() {
  const glitters = ["✨", "⭐", "💫", "🌟"];
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const el = document.createElement("div");
      el.className = "glitter";
      el.innerText = glitters[Math.floor(Math.random() * glitters.length)];
      const angle = Math.random() * 360;
      const dist  = 80 + Math.random() * 220;
      el.style.setProperty("--tx", Math.cos(angle * Math.PI / 180) * dist + "px");
      el.style.setProperty("--ty", Math.sin(angle * Math.PI / 180) * dist + "px");
      el.style.left = "50%";
      el.style.top  = "45%";
      el.style.fontSize = (14 + Math.random() * 14) + "px";
      el.style.animationDuration = (0.8 + Math.random() * 0.8) + "s";
      heroParticles.appendChild(el);
      setTimeout(() => el.remove(), 1800);
    }, i * 40);
  }
}

/* 🎆 Fireworks bursts */
function launchFireworks() {
  const colors = ["#ff4d88", "#ff9900", "#00cfff", "#a855f7", "#22c55e", "#f59e0b"];
  const positions = [
    { x: "20%", y: "25%" },
    { x: "50%", y: "15%" },
    { x: "80%", y: "25%" },
    { x: "35%", y: "35%" },
    { x: "65%", y: "30%" },
  ];

  positions.forEach((pos, pi) => {
    setTimeout(() => {
      const count = 18;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement("div");
        spark.className = "firework-spark";
        const angle = (i / count) * 360;
        const dist  = 60 + Math.random() * 80;
        spark.style.left = pos.x;
        spark.style.top  = pos.y;
        spark.style.setProperty("--tx", Math.cos(angle * Math.PI / 180) * dist + "px");
        spark.style.setProperty("--ty", Math.sin(angle * Math.PI / 180) * dist + "px");
        spark.style.background = colors[Math.floor(Math.random() * colors.length)];
        spark.style.animationDuration = (0.6 + Math.random() * 0.4) + "s";
        heroParticles.appendChild(spark);
        setTimeout(() => spark.remove(), 1200);
      }
    }, pi * 300 + 100);
  });

  setTimeout(() => launchFireworksWave(), 1800);
}

function launchFireworksWave() {
  const colors = ["#ff4d88", "#ffd700", "#c084fc", "#34d399"];
  const positions = [
    { x: "15%", y: "20%" },
    { x: "50%", y: "10%" },
    { x: "85%", y: "20%" },
  ];
  positions.forEach((pos, pi) => {
    setTimeout(() => {
      for (let i = 0; i < 16; i++) {
        const spark = document.createElement("div");
        spark.className = "firework-spark";
        const angle = (i / 16) * 360;
        const dist  = 50 + Math.random() * 70;
        spark.style.left = pos.x;
        spark.style.top  = pos.y;
        spark.style.setProperty("--tx", Math.cos(angle * Math.PI / 180) * dist + "px");
        spark.style.setProperty("--ty", Math.sin(angle * Math.PI / 180) * dist + "px");
        spark.style.background = colors[Math.floor(Math.random() * colors.length)];
        spark.style.animationDuration = "0.7s";
        heroParticles.appendChild(spark);
        setTimeout(() => spark.remove(), 1000);
      }
    }, pi * 250);
  });
}

/* ══════════════════════════════════════════════
   VIDEO MODAL
══════════════════════════════════════════════ */
lastSurpriseBtn.addEventListener("click", () => {
  fadeOutMusic();
  videoModal.classList.remove("hidden");
  surpriseVideo.currentTime = 0;
  surpriseVideo.play().catch(() => {});
});

closeVideoBtn.addEventListener("click", closeVideoModal);
videoModal.addEventListener("click", e => { if (e.target === videoModal) closeVideoModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeVideoModal(); });

function closeVideoModal() {
  surpriseVideo.pause();
  videoModal.classList.add("hidden");
  music.volume = 0;
  music.play().catch(() => {});
  fadeInMusic();
}

function fadeOutMusic(duration = 1200) {
  const step = music.volume / (duration / 50);
  const id = setInterval(() => {
    if (music.volume > step) {
      music.volume = Math.max(0, music.volume - step);
    } else {
      music.volume = 0;
      music.pause();
      clearInterval(id);
    }
  }, 50);
}

function fadeInMusic(target = 0.5, duration = 1500) {
  music.volume = 0;
  music.play().catch(() => {});
  const step = target / (duration / 50);
  const id = setInterval(() => {
    if (music.volume < target - step) {
      music.volume = Math.min(target, music.volume + step);
    } else {
      music.volume = target;
      clearInterval(id);
    }
  }, 50);
}

/* ══════════════════════════════════════════════
   TYPEWRITER EFFECT
══════════════════════════════════════════════ */
const fullMessage = `Harshi, you are one of the most precious parts of my life. Thank you for being so loving, strong, funny, and truly unforgettable. I hope this year brings you peace, success, pretty little moments, and everything your heart secretly wishes for.`;
const signature   = "— With love, always 💗";

function startTypewriter() {
  const para = document.getElementById("typewriterText");
  const sign = document.getElementById("signatureText");
  para.textContent  = "";
  sign.textContent  = "";
  sign.style.opacity = "0";

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.disconnect();
        typeText(para, fullMessage, 28, () => {
          setTimeout(() => {
            sign.style.opacity = "1";
            typeText(sign, signature, 40);
          }, 300);
        });
      }
    });
  }, { threshold: 0.3 });

  observer.observe(para);
}

function typeText(el, text, speed, onDone) {
  let i = 0;
  const id = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(id);
      if (onDone) onDone();
    }
  }, speed);
}