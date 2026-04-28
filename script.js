// ─── STARS ───
function makeStars(container, count) {
  for (let i = 0; i < count; i++) {
    const s = document.createElement("div");
    s.className = "star";
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;--d:${2 + Math.random() * 4}s;animation-delay:${Math.random() * 4}s;opacity:${Math.random() * 0.6 + 0.1};width:${Math.random() < 0.2 ? 3 : 2}px;height:${Math.random() < 0.2 ? 3 : 2}px`;
    container.appendChild(s);
  }
}
makeStars(document.getElementById("star-field-overlay"), 80);
makeStars(document.getElementById("star-field-hero"), 60);

// ─── BIRTHDAY MUSIC ───
function playBirthdaySong() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [
      [261.63, 0.3],
      [261.63, 0.15],
      [293.66, 0.45],
      [261.63, 0.45],
      [349.23, 0.45],
      [329.63, 0.9],
      [261.63, 0.3],
      [261.63, 0.15],
      [293.66, 0.45],
      [261.63, 0.45],
      [392.0, 0.45],
      [349.23, 0.9],
      [261.63, 0.3],
      [261.63, 0.15],
      [523.25, 0.45],
      [440.0, 0.45],
      [349.23, 0.45],
      [329.63, 0.45],
      [293.66, 0.9],
      [466.16, 0.3],
      [466.16, 0.15],
      [440.0, 0.45],
      [349.23, 0.45],
      [392.0, 0.45],
      [349.23, 0.9],
    ];
    let t = ctx.currentTime + 0.1;
    notes.forEach(([freq, dur]) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g);
      g.connect(ctx.destination);
      o.frequency.value = freq;
      o.type = "triangle";
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.18, t + 0.05);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.9);
      o.start(t);
      o.stop(t + dur);
      t += dur * 1.05;
    });
  } catch (e) {}
}

// ─── BALLOONS ───
const colors = [
  "#ff6b9d",
  "#ffd93d",
  "#6bceff",
  "#a78bfa",
  "#ff9f7f",
  "#80ffdb",
  "#ff6b6b",
  "#ffc6ff",
];

function launchBalloon(canvas) {
  const b = document.createElement("div");
  b.className = "balloon";
  const color = colors[Math.floor(Math.random() * colors.length)];
  const left = 5 + Math.random() * 90;
  const size = 40 + Math.random() * 30;
  const duration = 4 + Math.random() * 5;
  const tilt = (Math.random() - 0.5) * 20 + "deg";
  b.style.cssText = `left:${left}%;width:${size}px;height:${size * 1.3}px;background:${color};animation-duration:${duration}s;--tilt:${tilt};animation-delay:${Math.random() * 2}s`;
  canvas.appendChild(b);
  setTimeout(() => b.remove(), (duration + 2) * 1000);
}

function launchBalloons(canvas, total) {
  let launched = 0;
  const interval = setInterval(() => {
    launchBalloon(canvas);
    launched++;
    if (launched >= total) clearInterval(interval);
  }, 100);
}

// ─── COUNTDOWN ───
const overlay = document.getElementById("countdown-overlay");
const countEl = document.getElementById("count-number");
const mainSite = document.getElementById("main-site");
const balloonCanvas = document.getElementById("balloon-canvas");

let count = 10;
let started = false;

function startCountdown() {
  if (started) return;
  started = true;

  const tick = setInterval(() => {
    count--;
    if (count > 0) {
      countEl.textContent = count;
      countEl.style.animation = "none";
      void countEl.offsetWidth;
      countEl.style.animation = "pulse-number 1s ease-in-out infinite";
    } else {
      clearInterval(tick);
      // Show balloons
      balloonCanvas.classList.add("visible");
      launchBalloons(balloonCanvas, 50);

      // Play music
      playBirthdaySong();

      // Show "0" briefly
      countEl.textContent = "🎉";

      // After 2.5s reveal site
      setTimeout(() => {
        overlay.classList.add("hidden");
        mainSite.classList.add("visible");
        setTimeout(() => {
          overlay.style.display = "none";
          balloonCanvas.classList.remove("visible");
        }, 1200);
      }, 2500);
    }
  }, 1000);
}

// Auto-start on load
window.addEventListener("load", () => setTimeout(startCountdown, 500));

// ─── CANDLE BLOW ───
let candlesBlow = 0;
const totalCandles = 5;

function blowCandles() {
  if (candlesBlow >= totalCandles) {
    // Relight
    for (let i = 1; i <= 5; i++) {
      document.getElementById("f" + i).classList.remove("out");
    }
    candlesBlow = 0;
    document.getElementById("cake-hint").textContent = "Tap again to blow! 🌬️";
    return;
  }
  const idx = candlesBlow + 1;
  document.getElementById("f" + idx).classList.add("out");
  candlesBlow++;
  if (candlesBlow === totalCandles) {
    document.getElementById("cake-hint").textContent =
      "🎉 Wish made! Tap to relight the candles.";
    shootConfetti();
  } else {
    document.getElementById("cake-hint").textContent =
      `${totalCandles - candlesBlow} candle${totalCandles - candlesBlow > 1 ? "s" : ""} left! Keep blowing… 🌬️`;
  }
}

function shootConfetti() {
  const confettiColors = [
    "#ff6b9d",
    "#ffd93d",
    "#6bceff",
    "#a78bfa",
    "#ff9f7f",
    "var(--gold)",
  ];
  for (let i = 0; i < 40; i++) {
    const c = document.createElement("div");
    c.className = "confetti-piece";
    c.style.cssText = `left:${20 + Math.random() * 60}%;top:40%;background:${confettiColors[Math.floor(Math.random() * confettiColors.length)]};animation-delay:${Math.random() * 0.5}s;transform:rotate(${Math.random() * 360}deg);border-radius:${Math.random() > 0.5 ? "50%" : "2px"}`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3500);
  }
}

// ─── WISHING CARDS ───
const wishData = [
  {
    icon: "🌸",
    label: "Joy & Happiness",
    delay: "0s",
    shimmerDur: "4s",
    shimmerDelay: "0s",
    cardBg: "#fff",
    cardBorder: "rgba(232,126,161,0.25)",
    cardShadow: "rgba(232,126,161,0.12)",
    cardGlow: "rgba(232,126,161,0.1)",
    cardText: "#2c1a2e",
    cardSub: "#7a4f6d",
    cardBackBg: "linear-gradient(135deg,#c9184a,#e87ea1)",
    quote:
      "May every single day of this new year bring you a reason to smile, a reason to laugh, and a reason to feel deeply grateful for this beautiful life.",
  },
  {
    icon: "🤲",
    label: "Blessings & Prayers",
    delay: "0.3s",
    shimmerDur: "5s",
    shimmerDelay: "1s",
    cardBg: "#fffdf5",
    cardBorder: "rgba(201,168,76,0.3)",
    cardShadow: "rgba(201,168,76,0.12)",
    cardGlow: "rgba(201,168,76,0.12)",
    cardText: "#2c1a2e",
    cardSub: "#7a4f6d",
    cardBackBg: "linear-gradient(135deg,#6b4c0a,#c9a84c)",
    quote:
      "May Allah shower you with endless mercy, open every door of goodness for you, and keep you surrounded by love, peace, and infinite blessings always.",
  },
  {
    icon: "💫",
    label: "Dreams Come True",
    delay: "0.6s",
    shimmerDur: "4.5s",
    shimmerDelay: "2s",
    cardBg: "#f9f5ff",
    cardBorder: "rgba(167,139,250,0.25)",
    cardShadow: "rgba(139,92,246,0.1)",
    cardGlow: "rgba(167,139,250,0.1)",
    cardText: "#2c1a2e",
    cardSub: "#7a4f6d",
    cardBackBg: "linear-gradient(135deg,#4c1d95,#8b5cf6)",
    quote:
      "Every dream you have ever held in your heart — may this year be the one where they finally bloom into something more beautiful than you even imagined.",
  },
  {
    icon: "🌿",
    label: "Health & Strength",
    delay: "0.9s",
    shimmerDur: "5.5s",
    shimmerDelay: "0.5s",
    cardBg: "#f4fff8",
    cardBorder: "rgba(52,183,104,0.2)",
    cardShadow: "rgba(52,183,104,0.1)",
    cardGlow: "rgba(52,183,104,0.1)",
    cardText: "#2c1a2e",
    cardSub: "#7a4f6d",
    cardBackBg: "linear-gradient(135deg,#1b4332,#40916c)",
    quote:
      "May your body be strong, your mind be clear, your heart be light, and your spirit be unbreakable. You deserve a life full of vibrant, radiant health.",
  },
  {
    icon: "🎯",
    label: "Success & Growth",
    delay: "0.2s",
    shimmerDur: "4.8s",
    shimmerDelay: "1.5s",
    cardBg: "#fff8f0",
    cardBorder: "rgba(234,88,12,0.18)",
    cardShadow: "rgba(234,88,12,0.08)",
    cardGlow: "rgba(234,88,12,0.08)",
    cardText: "#2c1a2e",
    cardSub: "#7a4f6d",
    cardBackBg: "linear-gradient(135deg,#7c2d12,#ea580c)",
    quote:
      "May your ambitions be met with open doors, your hard work rewarded beyond measure, and your path forward always lit with clarity, purpose, and unstoppable momentum.",
  },
  {
    icon: "💛",
    label: "Love & Friendship",
    delay: "0.7s",
    shimmerDur: "3.8s",
    shimmerDelay: "2.5s",
    cardBg: "#fffcf0",
    cardBorder: "rgba(201,168,76,0.22)",
    cardShadow: "rgba(201,168,76,0.1)",
    cardGlow: "rgba(250,204,21,0.1)",
    cardText: "#2c1a2e",
    cardSub: "#7a4f6d",
    cardBackBg: "linear-gradient(135deg,#2c1a3e,#e87ea1)",
    quote:
      "May you always be surrounded by people who see your light, celebrate your wins, hold your hand through the hard parts, and love you exactly as you are — endlessly and without condition.",
  },
];

const wishGrid = document.getElementById("wish-grid");

wishData.forEach((w, i) => {
  const card = document.createElement("div");
  card.className = "wish-card";
  card.innerHTML = `
    <div class="wish-card-inner">
      <div class="wish-front" style="--card-bg:${w.cardBg};--card-border:${w.cardBorder};--card-shadow:${w.cardShadow};--card-glow:${w.cardGlow};--card-text:${w.cardText};--card-sub:${w.cardSub};--shimmer-dur:${w.shimmerDur};--shimmer-delay:${w.shimmerDelay}">
        <span class="wish-icon" style="--delay:${w.delay}">${w.icon}</span>
        <div class="wish-label">${w.label}</div>
        <div class="wish-tap">tap to open</div>
      </div>
      <div class="wish-back" style="background:${w.cardBackBg}">
        <div class="wish-quote-mark">"</div>
        <p class="wish-quote">${w.quote}</p>
        <div class="wish-close-hint">tap to close</div>
      </div>
    </div>
  `;
  card.addEventListener("click", () => {
    const wasFlipped = card.classList.contains("flipped");
    card.classList.toggle("flipped");
    if (!wasFlipped) burstParticles(card);
  });
  wishGrid.appendChild(card);
});

function burstParticles(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const palette = [
    "#ff6b9d",
    "#ffd93d",
    "#c9a84c",
    "#a78bfa",
    "#6bceff",
    "#80ffdb",
  ];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("div");
    p.className = "wish-particle";
    const angle = (i / 14) * Math.PI * 2;
    const dist = 40 + Math.random() * 50;
    p.style.cssText = `left:${cx}px;top:${cy}px;background:${palette[i % palette.length]};--px:${Math.cos(angle) * dist}px;--py:${Math.sin(angle) * dist}px;animation-delay:${Math.random() * 0.1}s`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }
}

// ─── GALLERY ───
const galleryItems = [
  { src: "img/g1.jpg", caption: "A bloom that never fades" },
  { src: "img/g2.webp", caption: "Moments that sparkle" },
  { src: "img/g3.webp", caption: "Riding every wave" },
  { src: "img/g4.webp", caption: "Golden beginnings" },
  { src: "img/g5.webp", caption: "Music in the air" },
  { src: "img/g6.webp", caption: "Growing beautifully" },
  { src: "img/g7.webp", caption: "Pure golden joy" },
  { src: "img/g8.webp", caption: "Free to fly" },
  { src: "img/g9.webp", caption: "Moonlit memories" },
  { src: "img/g10.webp", caption: "Tied with love" },
];

const grid = document.getElementById("gallery-grid");

galleryItems.forEach((item, i) => {
  const el = document.createElement("div");
  el.className = "gallery-item";
  el.style.transitionDelay = (i % 4) * 80 + "ms";
  el.innerHTML = `
    <img src="${item.src}" alt="${item.caption}" loading="lazy"
      style="width:100%;display:block;border-radius:14px;object-fit:cover;transition:transform 0.5s ease;" />
    <div class="gallery-overlay"><span class="gallery-caption">${item.caption}</span></div>
  `;
  el.addEventListener("click", () => openLightbox(item));
  grid.appendChild(el);
});

// Intersection observer for scroll-in animations
const galleryObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in-view");
        galleryObs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

document
  .querySelectorAll(".gallery-item")
  .forEach((el) => galleryObs.observe(el));

function openLightbox(item) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").style.cssText =
    `height:260px;background:linear-gradient(135deg,${item.g1},${item.g2});display:flex;align-items:center;justify-content:center;font-size:90px`;
  document.getElementById("lightbox-img").textContent = item.emoji;
  document.getElementById("lightbox-caption").textContent = item.caption;
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox(e) {
  if (
    e &&
    e.target !== document.getElementById("lightbox") &&
    e.target !== document.getElementById("lightbox-close")
  )
    return;
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

// ─── MESSAGE FORM ───
function submitMessage() {
  const name = document.getElementById("msg-name").value.trim();
  const body = document.getElementById("msg-body").value.trim();
  const confirm = document.getElementById("msg-confirm");
  if (!name || !body) {
    confirm.style.color = "#ff6b9d";
    confirm.style.opacity = "1";
    confirm.textContent = "Please enter your name and message 💌";
    return;
  }
  // Add card to grid
  const grid = document.querySelector(".messages-grid");
  const card = document.createElement("div");
  card.className = "msg-card";
  card.style.animation = "none";
  card.innerHTML = `<div class="msg-quote-mark">"</div><p class="msg-text">${body.replace(/</g, "&lt;")}</p><div class="msg-author">— ${name.replace(/</g, "&lt;")} 💛</div>`;
  grid.appendChild(card);
  document.getElementById("msg-name").value = "";
  document.getElementById("msg-body").value = "";
  confirm.style.color = "var(--gold)";
  confirm.style.opacity = "1";
  confirm.textContent = "✓ Your message has been sent with love!";
  setTimeout(() => (confirm.style.opacity = "0"), 3500);
  card.scrollIntoView({ behavior: "smooth", block: "center" });
}
