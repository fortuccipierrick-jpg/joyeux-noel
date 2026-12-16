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
    const count = Math.round((canvas.width * canvas.height) / 18000);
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
    ctx.fillStyle = 'rgba(246, 243, 236, 0.85)';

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

giftBox.addEventListener('click', () => {
  if (giftBox.classList.contains('opened')) return;

  giftBox.classList.add('opened');

  // Laisse le temps à l'animation du couvercle de se jouer avant de
  // basculer vers l'écran de révélation
  setTimeout(() => {
    giftScreen.classList.add('hidden');
    revealScreen.classList.remove('hidden');
  }, 900);
});

/* ----------------------- DEV : accès rapide pour tester -----------------------
   Pour prévisualiser le cadeau sans attendre le 25 décembre, ouvre la
   console du navigateur et tape : showGiftScreen()
   ------------------------------------------------------------------- */
