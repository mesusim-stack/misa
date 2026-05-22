/* ══════════════════════════════════════════
   misa — script.js
   starry background + interactive loader + scroll reveal
   ══════════════════════════════════════════ */

// ── Smart Interactive Page Loader ──
window.addEventListener('load', () => {
  // Only auto-trigger loading if we are NOT on the interactive bloom page
  if (!document.getElementById('gift-btn')) {
    setTimeout(() => {
      document.body.classList.remove("not-loaded");
    }, 600);
  }
});

// ── Viewport Scroll Reveal Observer ──
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.photo, .note').forEach(el => revealObserver.observe(el));

// ── Programmatic Realistic Twinkling Starry Sky Canvas ──
(function() {
  const canvas = document.createElement('canvas');
  canvas.className = 'starry-canvas';
  // Prepend so it sits nicely behind the main HTML layouts but on top of the deep gradient backdrops
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');

  let stars = [];
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  // Track window resizing smoothly
  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    initStars();
  });

  // Populate stars proportionally based on screen dimensions
  function initStars() {
    stars = [];
    const densityRatio = Math.floor((w * h) / 6500); // Elegant dispersion spacing
    const starLimit = Math.min(densityRatio, 280);
    
    for (let i = 0; i < starLimit; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.1 + 0.3, // Diverse star sizes from dust specks to tiny bright bodies
        maxAlpha: Math.random() * 0.75 + 0.2, // Delicate variations in brightness limits
        phase: Math.random() * Math.PI * 2, // Staggered initial sine waves
        speed: Math.random() * 0.012 + 0.004 // Twinkle speeds
      });
    }
  }

  // Graceful Slow Shooting Stars
  let shootingStar = null;
  function triggerShootingStar() {
    // Only schedule if tab is active to preserve resources
    if (document.hidden) {
      setTimeout(triggerShootingStar, 5000);
      return;
    }
    
    shootingStar = {
      x: Math.random() * w * 0.6,
      y: Math.random() * h * 0.35,
      dx: Math.random() * 3.5 + 3.5, // horizontal glide speeds
      dy: Math.random() * 1.8 + 1.8, // vertical glide speeds
      len: Math.random() * 70 + 40, // Elegant tail length
      alpha: 1,
      fadeSpeed: 0.015 // Smooth fade out duration
    };

    // Schedule subsequent shooting stars at beautiful irregular intervals
    setTimeout(triggerShootingStar, Math.random() * 16000 + 10000);
  }
  
  // Prime the first shooting star sequence
  setTimeout(triggerShootingStar, Math.random() * 7000 + 4000);

  // Render loop
  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Render a faint glowing deep-space nebula back-aura
    const nebula = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, Math.max(w, h));
    nebula.addColorStop(0, 'rgba(28, 6, 32, 0.22)'); // Romantic faint gothic purple tint
    nebula.addColorStop(0.5, 'rgba(12, 12, 12, 0)');
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, w, h);

    // Draw active twinkling stars
    for (let s of stars) {
      s.phase += s.speed;
      const currentAlpha = s.maxAlpha * (Math.sin(s.phase) * 0.45 + 0.55); // smooth oscillating glow
      
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(184, 176, 168, ${currentAlpha})`; // warm gray color matching theme palette
      ctx.fill();
    }

    // Render glide of the active shooting star
    if (shootingStar) {
      ctx.beginPath();
      const trailGrad = ctx.createLinearGradient(
        shootingStar.x, shootingStar.y,
        shootingStar.x - shootingStar.dx * 8, shootingStar.y - shootingStar.dy * 8
      );
      trailGrad.addColorStop(0, `rgba(184, 176, 168, ${shootingStar.alpha})`);
      trailGrad.addColorStop(1, 'rgba(184, 176, 168, 0)');

      ctx.strokeStyle = trailGrad;
      ctx.lineWidth = 1.2;
      ctx.moveTo(shootingStar.x, shootingStar.y);
      ctx.lineTo(shootingStar.x - shootingStar.dx * 7, shootingStar.y - shootingStar.dy * 7);
      ctx.stroke();

      // Shift position and apply fade decay
      shootingStar.x += shootingStar.dx;
      shootingStar.y += shootingStar.dy;
      shootingStar.alpha -= shootingStar.fadeSpeed;

      if (shootingStar.alpha <= 0 || shootingStar.x > w || shootingStar.y > h) {
        shootingStar = null;
      }
    }

    requestAnimationFrame(draw);
  }

  // Init and start
  initStars();
  draw();
})();
