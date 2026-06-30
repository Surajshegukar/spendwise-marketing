/* ============================================
   SpendWise Marketing — script.js
   GSAP 3 + ScrollTrigger + Lenis
   ============================================ */

/* ── 1. LENIS SMOOTH SCROLL ── */
const lenis = new Lenis({
  duration: 1.15,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false,
});

// Tick Lenis inside rAF
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Wire Lenis → GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ── 2. NAVBAR ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu  = document.getElementById('mobile-menu');
menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});
mobileMenu?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => mobileMenu.classList.add('hidden'))
);

/* ── 3. HERO ENTRANCE  (no .sw-reveal on hero elements — avoids conflict) ──
   Hero elements start visible in HTML; GSAP .from() temporarily sets
   opacity/transform then animates to the element's natural state.         */
gsap.timeline({ defaults: { ease: 'power3.out' } })
  .from('#hero-text .hero-anim', {
    opacity: 0, y: 32, stagger: 0.12, duration: 0.75,
  })
  .from('#hero-visual', {
    opacity: 0, x: 56, duration: 1, ease: 'power4.out',
  }, '-=0.7')
  .from('.fc-sms',    { opacity: 0, x: -32, y: 16, duration: 0.65 }, '-=0.55')
  .from('.fc-budget', { opacity: 0, x:  32, y:-16, duration: 0.65 }, '-=0.5');

/* ── 4. PHONE BALANCE COUNT-UP (runs once on page load) ── */
(function() {
  const el = document.getElementById('phone-balance');
  if (!el) return;
  const target = 24562, dur = 1800, t0 = performance.now();
  function tick(now) {
    const p = Math.min((now - t0) / dur, 1);
    const v = 1 - Math.pow(1 - p, 3); // ease-out-cubic
    el.textContent = '$' + (v * target).toLocaleString('en-US', {
      minimumFractionDigits: 2, maximumFractionDigits: 2,
    });
    if (p < 1) requestAnimationFrame(tick);
  }
  setTimeout(() => requestAnimationFrame(tick), 700);
})();

/* ── 5. SCROLL-REVEAL for .sw-reveal elements ──
   These are NOT hero elements; they start with opacity:0 via CSS.        */
gsap.utils.toArray('.sw-reveal').forEach(el => {
  const delay = parseFloat(el.dataset.delay || 0);
  gsap.to(el, {
    opacity: 1, y: 0,
    duration: 0.75,
    delay,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      once: true,
    },
  });
});

/* ── 6. STATS COUNT-UP ── */
document.querySelectorAll('.stat-num').forEach(numEl => {
  ScrollTrigger.create({
    trigger: numEl,
    start: 'top 85%',
    once: true,
    onEnter: () => {
      if (numEl.dataset.counted) return;
      numEl.dataset.counted = '1';
      const target = parseInt(numEl.dataset.target, 10);
      const prefix = numEl.dataset.prefix || '';
      const suffix = numEl.dataset.suffix || '';
      const dur = 1600, t0 = performance.now();
      function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        const v = 1 - Math.pow(1 - p, 3);
        const cur = Math.floor(v * target);
        if (target >= 1_000_000)  numEl.textContent = prefix + (cur / 1_000_000).toFixed(1) + 'M' + suffix;
        else if (target >= 1_000) numEl.textContent = prefix + Math.round(cur / 1000) + 'K+' + suffix;
        else                      numEl.textContent = prefix + cur + suffix;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    },
  });
});

/* ── 7. BUDGET BARS ── */
ScrollTrigger.create({
  trigger: '#budget-bars-el',
  start: 'top 88%',
  once: true,
  onEnter: () => {
    document.querySelectorAll('.bbar-fill').forEach(fill => {
      gsap.to(fill, { width: fill.dataset.w, duration: 1.1, ease: 'power3.out' });
    });
  },
});

/* ── 8. CHART BARS ── */
ScrollTrigger.create({
  trigger: '#mini-chart-el',
  start: 'top 90%',
  once: true,
  onEnter: () => {
    document.querySelectorAll('.cbar-light').forEach((bar, i) => {
      gsap.to(bar, { height: bar.dataset.h, duration: 0.8, delay: i * 0.08, ease: 'power3.out' });
    });
  },
});

/* ── 9. STEPS connecting line draw ── */
gsap.fromTo('#steps-line',
  { scaleY: 0 },
  { scaleY: 1, duration: 1.2, ease: 'power2.inOut',
    scrollTrigger: { trigger: '#how-it-works', start: 'top 75%', once: true } }
);

/* ── 10. PARALLAX BLOBS on hero ── */
gsap.to('.blob-hero', {
  y: -80, ease: 'none',
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1.5 },
});

/* ── 11. SMOOTH ANCHOR SCROLLING via Lenis ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -80, duration: 1.4 });
  });
});

/* ── 12. NAV ACTIVE LINK highlight on scroll ── */
const navAnchors = document.querySelectorAll('#nav-links .nav-link');
const sections   = document.querySelectorAll('section[id]');
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navAnchors.forEach(a => a.style.color = '');
    const active = document.querySelector(`#nav-links a[href="#${entry.target.id}"]`);
    if (active) active.style.color = '#ffd634';
  });
}, { threshold: 0.45 });
sections.forEach(s => io.observe(s));

/* ── 13. CURSOR GLOW (desktop only) ── */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = Object.assign(document.createElement('div'), {});
  glow.style.cssText = [
    'position:fixed', 'width:280px', 'height:280px', 'border-radius:50%',
    'background:radial-gradient(circle,rgba(255,214,52,0.08) 0%,transparent 70%)',
    'pointer-events:none', 'z-index:9999', 'transform:translate(-50%,-50%)',
    'mix-blend-mode:multiply', 'transition:opacity .3s',
  ].join(';');
  document.body.appendChild(glow);
  let mx = -999, my = -999;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
  gsap.ticker.add(() => gsap.set(glow, { x: mx, y: my }));
}
