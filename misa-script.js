/* ══════════════════════════════════════════════
   FOR MISA 🖤 — Dark Romance Gothic Script
   ══════════════════════════════════════════════ */

// ─── Flower Animation Init (from original main.js) ───
window.onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
};

// ─── Anniversary Day Counter ───
function updateDayCounter() {
  // PLACEHOLDER: Change this date to your actual anniversary
  const anniversary = new Date('2024-12-25');
  const now = new Date();
  const diff = now - anniversary;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const el = document.getElementById('day-counter');
  if (el) {
    if (days >= 365) {
      const years = Math.floor(days / 365);
      const remainingDays = days % 365;
      el.textContent = `${years} year${years > 1 ? 's' : ''}, ${remainingDays} day${remainingDays !== 1 ? 's' : ''}`;
    } else {
      el.textContent = `${days} day${days !== 1 ? 's' : ''}`;
    }
  }
}
updateDayCounter();
setInterval(updateDayCounter, 60000);

// ─── Ambient Floating Elements (petals, bats, stars) ───
const ambientContainer = document.getElementById('ambient-container');

function createPetal() {
  const petal = document.createElement('div');
  petal.classList.add('ambient-petal');
  const startX = Math.random() * window.innerWidth;
  const duration = 8 + Math.random() * 12;
  const size = 8 + Math.random() * 10;
  const drift = (Math.random() - 0.5) * 200;
  const rotation = Math.random() * 720;
  
  petal.style.cssText = `
    left: ${startX}px; top: -20px;
    width: ${size}px; height: ${size * 0.8}px;
    opacity: ${0.3 + Math.random() * 0.4};
    animation: petalFall ${duration}s linear forwards;
    --drift: ${drift}px; --rot: ${rotation}deg;
  `;
  
  ambientContainer.appendChild(petal);
  setTimeout(() => petal.remove(), duration * 1000);
}

function createBat() {
  const bat = document.createElement('div');
  bat.classList.add('ambient-bat');
  bat.innerHTML = '🦇';
  const startY = Math.random() * window.innerHeight * 0.5;
  const duration = 10 + Math.random() * 15;
  const startSide = Math.random() > 0.5;
  
  bat.style.cssText = `
    ${startSide ? 'left: -30px' : 'right: -30px'}; top: ${startY}px;
    font-size: ${10 + Math.random() * 10}px;
    animation: batFly${startSide ? 'Right' : 'Left'} ${duration}s linear forwards;
  `;
  
  ambientContainer.appendChild(bat);
  setTimeout(() => bat.remove(), duration * 1000);
}

function createStar() {
  const star = document.createElement('div');
  star.classList.add('ambient-star');
  star.style.cssText = `
    left: ${Math.random() * 100}%; top: ${Math.random() * 40}%;
    width: ${2 + Math.random() * 3}px; height: ${2 + Math.random() * 3}px;
    animation-delay: ${Math.random() * 3}s;
    animation-duration: ${2 + Math.random() * 4}s;
  `;
  ambientContainer.appendChild(star);
  setTimeout(() => star.remove(), 15000);
}

// Inject ambient keyframes
const ambientStyles = document.createElement('style');
ambientStyles.textContent = `
  @keyframes petalFall {
    0% { transform: translateY(0) translateX(0) rotate(0); opacity: 0; }
    10% { opacity: 0.6; }
    90% { opacity: 0.4; }
    100% { transform: translateY(${window.innerHeight + 50}px) translateX(var(--drift)) rotate(var(--rot)); opacity: 0; }
  }
  @keyframes batFlyRight {
    0% { transform: translateX(0) translateY(0); opacity: 0; }
    10% { opacity: 0.3; }
    50% { transform: translateX(${window.innerWidth * 0.5}px) translateY(-40px); }
    90% { opacity: 0.2; }
    100% { transform: translateX(${window.innerWidth + 60}px) translateY(30px); opacity: 0; }
  }
  @keyframes batFlyLeft {
    0% { transform: translateX(0) translateY(0); opacity: 0; }
    10% { opacity: 0.3; }
    50% { transform: translateX(-${window.innerWidth * 0.5}px) translateY(-30px); }
    90% { opacity: 0.2; }
    100% { transform: translateX(-${window.innerWidth + 60}px) translateY(20px); opacity: 0; }
  }
`;
document.head.appendChild(ambientStyles);

// Spawn ambient elements at intervals
setInterval(createPetal, 2000);
setInterval(createBat, 12000);
setInterval(createStar, 3000);

// Initial batch
for (let i = 0; i < 5; i++) setTimeout(createStar, i * 500);
setTimeout(createPetal, 500);

// ─── Scroll Reveal ───
function initScrollReveal() {
  const reveals = document.querySelectorAll('.gallery-item, .journal-page, .tombstone');
  reveals.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}
initScrollReveal();

// ─── Smooth Scroll for indicator ───
document.querySelector('.scroll-indicator')?.addEventListener('click', () => {
  document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
});
