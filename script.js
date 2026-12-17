/* ===================================================================
   JOYEUX NOËL — script.js
   -------------------------------------------------------------------
   1. Neige animée en fond (canvas)
   2. Compte à rebours jusqu'au 25 décembre 00h00 (heure locale du visiteur)
   3. À zéro : affichage de l'écran "cadeau"
   4. Clic sur le cadeau : animation d'ouverture puis affichage de la
      révélation (photos + textes)
   =================================================================== */

/* ----------------------- 1. NEIGE ANIMÉE ----------------------- */

(function initSnow() {
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  let flakes = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createFlakes() {
    const count = Math.round((canvas.width * canvas.height) / 5000);
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      speed: Math.random() * 0.6 + 0.3,
      drift: Math.random() * 0.6 - 0.3
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';

    for (const flake of flakes) {
      ctx.beginPath();
      ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      ctx.fill();

      flake.y += flake.speed;
      flake.x += flake.drift;

      if (flake.y > canvas.height) {
        flake.y = -5;
        flake.x = Math.random() * canvas.width;
      }
    }

    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => {
    resize();
    createFlakes();
  });

  resize();
  createFlakes();
  draw();
})();

/* ----------------------- 1 bis. CIEL ÉTOILÉ ----------------------- */

(function initStars() {
  const container = document.getElementById('stars-container');
  const count = 70;

  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 70}%`; // reste dans la moitié haute du ciel
    star.style.animationDelay = `${Math.random() * 3.5}s`;
    container.appendChild(star);
  }
})();

/* ----------------------- 1 ter. PETIT VILLAGE AU LOIN ----------------------- */

(function initVillage() {
  const village = document.getElementById('village');
  const houseCount = 9;

  for (let i = 0; i < houseCount; i++) {
    const house = document.createElement('div');
    house.className = 'village-house';

    const width = 28 + Math.random() * 30;
    const height = 24 + Math.random() * 26;
    house.style.width = `${width}px`;
    house.style.height = `${height}px`;
    house.style.left = `${(i / houseCount) * 100 + Math.random() * 4}%`;

    // 1 à 2 fenêtres éclairées par maison
    const windowCount = Math.random() > 0.5 ? 2 : 1;
    for (let w = 0; w < windowCount; w++) {
      const win = document.createElement('span');
      win.className = 'village-window';
      win.style.left = `${20 + Math.random() * 50}%`;
      win.style.top = `${25 + Math.random() * 45}%`;
      win.style.animationDelay = `${Math.random() * 3}s`;
      house.appendChild(win);
    }

    village.appendChild(house);
  }
})();

/* ----------------------- 2. COMPTE À REBOURS ----------------------- */

/* Calcule le prochain 25 décembre à 00h00, heure locale du visiteur */
function getNextChristmas() {
  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (target <= now) {
    target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
  }
  return target;
}

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

const countdownScreen = document.getElementById('countdown-screen');
const giftScreen = document.getElementById('gift-screen');

function pad(value) {
  return String(value).padStart(2, '0');
}

/* Petite pulsation visuelle à chaque changement de chiffre */
function tick(el, newValue) {
  if (el.textContent !== newValue) {
    el.textContent = newValue;
    el.classList.remove('tick');
    // force le redémarrage de l'animation CSS
    void el.offsetWidth;
    el.classList.add('tick');
  }
}

function updateCountdown() {
  const target = getNextChristmas();
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) {
    showGiftScreen();
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  tick(daysEl, pad(days));
  tick(hoursEl, pad(hours));
  tick(minutesEl, pad(minutes));
  tick(secondsEl, pad(seconds));
}

function showGiftScreen() {
  clearInterval(countdownInterval);
  countdownScreen.classList.add('hidden');
  giftScreen.classList.remove('hidden');
}

updateCountdown();
const countdownInterval = setInterval(updateCountdown, 1000);

/* ----------------------- 3. OUVERTURE DU CADEAU ----------------------- */

const giftBox = document.getElementById('gift-box');
const revealScreen = document.getElementById('reveal-screen');
const lightBurst = document.getElementById('light-burst');
const confettiContainer = document.getElementById('confetti-container');

const confettiColors = ['#d7a94f', '#f1d9a0', '#335c4c', '#f6f3ec', '#c84d4d'];

function launchConfetti() {
  const pieceCount = 60;

  for (let i = 0; i < pieceCount; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    piece.style.animationDuration = `${2.2 + Math.random() * 1.6}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    confettiContainer.appendChild(piece);

    // Nettoie chaque confetti une fois son animation terminée
    piece.addEventListener('animationend', () => piece.remove());
  }
}

/* Masque le sapin, le bonhomme de neige et le traîneau pendant la
   révélation, pour ne pas distraire des photos */
function hideDecor() {
  document.querySelectorAll('.decor, .santa-sleigh').forEach((el) => {
    el.classList.add('decor-hidden');
  });
}

giftBox.addEventListener('click', () => {
  if (giftBox.classList.contains('opened') || giftBox.classList.contains('shaking')) return;

  // 1. Petit tremblement d'anticipation
  giftBox.classList.add('shaking');

  setTimeout(() => {
    giftBox.classList.remove('shaking');

    // 2. Ouverture : couvercle qui s'envole, pans qui s'écartent,
    //    flash de lumière et confettis
    giftBox.classList.add('opened');
    lightBurst.classList.add('burst');
    launchConfetti();

    // 3. Bascule vers l'écran de révélation une fois l'animation jouée
    setTimeout(() => {
      giftScreen.classList.add('hidden');
      revealScreen.classList.remove('hidden');
      hideDecor();
    }, 1000);
  }, 500);
});

/* ----------------------- DEV : accès rapide pour tester -----------------------
   Pour prévisualiser le cadeau sans attendre le 25 décembre, ouvre la
   console du navigateur et tape : showGiftScreen()
   ------------------------------------------------------------------- */
