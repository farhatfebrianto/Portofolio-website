/* =========================================
   PORTFOLIO JS — Alex Rivera
   ========================================= */

// ---- THEME TOGGLE ----
const html = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const stored = localStorage.getItem('theme');
if (stored) html.setAttribute('data-theme', stored);

themeToggle.addEventListener('click', () => {
  const cur = html.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ---- MOBILE MENU ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const open = mobileMenu.classList.contains('open');
  document.body.style.overflow = open ? 'hidden' : '';
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- NAV SCROLL EFFECT ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.style.background = window.scrollY > 60
    ? 'rgba(10,15,30,0.9)'
    : 'rgba(10,15,30,0.6)';
}, { passive: true });

// ---- REVEAL ON SCROLL ----
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings in same parent
      const siblings = [...entry.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, Math.min(idx * 80, 400));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

// ---- ACTIVE NAV LINK ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active',
          link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

// ---- FORM SUBMIT ----
const form = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  // Simulate async send
  setTimeout(() => {
    btn.textContent = 'Message Sent ✓';
    btn.style.background = '#22c55e';
    formNote.textContent = "Thanks! I'll get back to you within 24 hours.";
    form.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message →';
      btn.style.background = '';
      btn.disabled = false;
      formNote.textContent = '';
    }, 4000);
  }, 1200);
});

// ---- SMOOTH SCROLL for hash links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- TYPING EFFECT for hero title ----
const titleEl = document.querySelector('.hero__title');
if (titleEl) {
  const words = ['Data Engineer', 'Data Analyst', 'Pipeline Architect', 'ETL Specialist'];
  let wi = 0, ci = 0, deleting = false;
  const type = () => {
    const word = words[wi];
    if (!deleting) {
      titleEl.innerHTML = word.slice(0, ci + 1) + ' <span class="accent">×</span> ' + words[(wi + 1) % words.length];
      ci++;
      if (ci === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      ci--;
      titleEl.innerHTML = word.slice(0, ci) + '<span style="opacity:.4">|</span> <span class="accent">×</span> ' + words[(wi + 1) % words.length];
      if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(type, deleting ? 55 : 90);
  };
  setTimeout(type, 1200);
}

// ---- TOOL CHIP HOVER RIPPLE ----
document.querySelectorAll('.tool-chip').forEach(chip => {
  chip.addEventListener('mouseenter', function() {
    this.style.transition = 'all 0.25s cubic-bezier(.4,0,.2,1)';
  });
});

// ---- PARALLAX SUBTLE for hero grid ----
const gridBg = document.querySelector('.hero__grid-bg');
window.addEventListener('mousemove', (e) => {
  if (!gridBg) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  gridBg.style.transform = `translate(${x}px, ${y}px)`;
}, { passive: true });

// ---- CURSOR GLOW ----
const glow = document.createElement('div');
glow.style.cssText = `
  position:fixed; width:300px; height:300px;
  border-radius:50%; pointer-events:none; z-index:0;
  background:radial-gradient(circle, rgba(245,166,35,0.04) 0%, transparent 70%);
  transform:translate(-50%,-50%);
  transition:left 0.8s ease, top 0.8s ease;
`;
document.body.appendChild(glow);
window.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
}, { passive: true });
