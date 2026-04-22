/* ============================================================
   NEXUS AI — MAIN JAVASCRIPT
   ============================================================ */

// ── PARTICLE CANVAS ──────────────────────────────────────────
(function () {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [], mouse = { x: null, y: null };

  const PARTICLE_COUNT = 90;
  const NEON = '0, 245, 196';
  const NEON2 = '123, 47, 255';

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }

  function Particle() {
    this.reset = function () {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.r = Math.random() * 1.5 + 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? NEON : NEON2;
    };
    this.reset();
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${NEON}, ${0.06 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }

      // Mouse interaction
      if (mouse.x !== null) {
        const dx = particles[i].x - mouse.x;
        const dy = particles[i].y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${NEON}, ${0.15 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.7;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
    }

    // Draw particles
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();


// ── NAVBAR SCROLL ────────────────────────────────────────────
(function () {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });
})();


// ── MOBILE MENU ──────────────────────────────────────────────
(function () {
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  const links = menu.querySelectorAll('a');

  burger.addEventListener('click', () => {
    menu.classList.toggle('open');
    const isOpen = menu.classList.contains('open');
    burger.querySelectorAll('span')[0].style.transform = isOpen ? 'rotate(45deg) translate(5px, 5px)' : '';
    burger.querySelectorAll('span')[1].style.opacity = isOpen ? '0' : '1';
    burger.querySelectorAll('span')[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px, -5px)' : '';
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });
})();


// ── SCROLL REVEAL ────────────────────────────────────────────
(function () {
  const reveals = [
    '.section-header',
    '.feat-card',
    '.stat-item',
    '.price-card',
    '.terminal-window',
    '.terminal-cta-text',
    '.footer-brand',
    '.footer-col',
  ];

  reveals.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 0.1}s`;
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


// ── STATS COUNTER ANIMATION ───────────────────────────────────
(function () {
  const stats = document.querySelectorAll('.stat-item');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        stats.forEach(stat => {
          const target = parseFloat(stat.dataset.val);
          const isFloat = !!stat.dataset.float;
          const counter = stat.querySelector('.stat-count');
          const fill = stat.querySelector('.stat-fill');
          const duration = 1800;
          const start = performance.now();

          // animate bar
          setTimeout(() => {
            fill.style.width = fill.style.getPropertyValue('--w') || '0%';
          }, 100);

          function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 4);
            const current = ease * target;
            counter.textContent = isFloat ? current.toFixed(1) : Math.floor(current).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
          }
          requestAnimationFrame(update);
        });
      }
    });
  }, { threshold: 0.3 });

  if (stats.length) observer.observe(stats[0]);
})();


// ── BILLING TOGGLE ────────────────────────────────────────────
(function () {
  const toggle = document.getElementById('billingToggle');
  if (!toggle) return;

  toggle.addEventListener('change', () => {
    const annual = toggle.checked;
    document.querySelectorAll('.price-val[data-monthly]').forEach(el => {
      const val = annual ? el.dataset.annual : el.dataset.monthly;
      animatePrice(el, val);
    });
  });

  function animatePrice(el, target) {
    const start = parseFloat(el.textContent);
    const end = parseFloat(target);
    const duration = 400;
    const s = performance.now();
    function step(now) {
      const p = Math.min((now - s) / duration, 1);
      el.textContent = Math.round(start + (end - start) * p);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
})();


// ── TERMINAL TYPEWRITER ───────────────────────────────────────
(function () {
  const out = document.getElementById('termOut');
  if (!out) return;

  const lines = [
    '{ "status": "connecting", "region": "us-east-1" }',
    '{ "status": "authenticated", "tier": "enterprise" }',
    '{ "models": 12, "latency_avg": "0.3ms" }',
    '{ "status": "ready", "session": "nx_a8f3b2c9" }',
    '> Neural engine initialized. Welcome to NEXUS AI.',
  ];

  let lineIdx = 0;
  let charIdx = 0;
  let currentEl = null;

  const termSection = document.querySelector('.terminal-section');
  let started = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !started) {
      started = true;
      setTimeout(typeNext, 800);
    }
  }, { threshold: 0.3 });

  if (termSection) observer.observe(termSection);

  function typeNext() {
    if (lineIdx >= lines.length) return;
    if (charIdx === 0) {
      currentEl = document.createElement('div');
      currentEl.style.color = lineIdx === lines.length - 1 ? 'rgba(0,245,196,0.9)' : '';
      out.appendChild(currentEl);
    }
    const line = lines[lineIdx];
    currentEl.textContent = line.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx < line.length) {
      setTimeout(typeNext, 18 + Math.random() * 20);
    } else {
      lineIdx++;
      charIdx = 0;
      if (lineIdx < lines.length) setTimeout(typeNext, 200);
    }
  }
})();


// ── CTA FORM ──────────────────────────────────────────────────
(function () {
  const form = document.getElementById('ctaForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-primary');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>✓ Access Requested!</span>';
    btn.style.background = 'rgba(0,245,196,0.8)';
    form.querySelector('input').value = '';
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.style.background = '';
    }, 3000);
  });
})();


// ── GLITCH EFFECT ON HERO TITLE ───────────────────────────────
(function () {
  const lines = document.querySelectorAll('.hero-title .line');
  lines.forEach(line => {
    line.addEventListener('mouseenter', () => {
      line.classList.add('glitch');
      setTimeout(() => line.classList.remove('glitch'), 400);
    });
  });

  const style = document.createElement('style');
  style.textContent = `
    @keyframes glitchAnim {
      0% { clip-path: inset(0 0 95% 0); transform: translate(-4px, 0); }
      20% { clip-path: inset(30% 0 50% 0); transform: translate(4px, 0); }
      40% { clip-path: inset(60% 0 20% 0); transform: translate(-2px, 0); }
      60% { clip-path: inset(10% 0 80% 0); transform: translate(2px, 0); }
      80% { clip-path: inset(70% 0 5% 0); transform: translate(-4px, 0); }
      100% { clip-path: inset(0 0 0 0); transform: translate(0, 0); }
    }
    .line.glitch {
      position: relative;
    }
    .line.glitch::before,
    .line.glitch::after {
      content: attr(data-text);
      position: absolute;
      left: 0; top: 0;
      width: 100%;
    }
    .line.glitch::before {
      color: #ff2d78;
      animation: glitchAnim 0.35s steps(1) both;
    }
    .line.glitch::after {
      color: #7b2fff;
      animation: glitchAnim 0.35s steps(1) 0.05s both;
    }
  `;
  document.head.appendChild(style);
})();


// ── CURSOR GLOW EFFECT ────────────────────────────────────────
(function () {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,245,196,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(glow);

  window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();


// ── STAT BAR OBSERVER FIX ─────────────────────────────────────
(function () {
  const fills = document.querySelectorAll('.stat-fill');
  fills.forEach(fill => {
    fill.style.setProperty('--w', fill.style.cssText.match(/--w:\s*([^;]+)/)?.[1] || '0%');
    fill.style.width = '0%';
  });

  const statsSection = document.getElementById('stats');
  if (!statsSection) return;

  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      fills.forEach(fill => {
        const target = fill.style.getPropertyValue('--w') || fill.getAttribute('style').match(/--w:\s*([^;]+)/)?.[1] || '0%';
        setTimeout(() => { fill.style.width = target; }, 200);
      });
      obs.disconnect();
    }
  }, { threshold: 0.2 });

  obs.observe(statsSection);
})();


// ── SMOOTH ANCHOR SCROLL ──────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ── README GENERATION ─────────────────────────────────────────
// README.md is included in the project root for GitHub
