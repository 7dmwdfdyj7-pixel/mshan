/* ═══════════════════════════════════════
   MSHAN — main.js
   Hassasiyet. Estetik. Form.
═══════════════════════════════════════ */

/* ── Hero load animation ── */
window.addEventListener('load', () => {
  document.querySelector('.hero').classList.add('hero--loaded');
});

/* ── Navbar scroll state ── */
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastScroll = y;
}, { passive: true });

/* ── Hero background slideshow ── */
const heroImgs = document.querySelectorAll('.hero__bg-img');
let currentSlide = 0;

function nextSlide() {
  heroImgs[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % heroImgs.length;
  heroImgs[currentSlide].classList.add('active');
}

setInterval(nextSlide, 5000);

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const delay = parseFloat(el.dataset.delay || 0);
    setTimeout(() => {
      el.classList.add('visible');
    }, delay);
    revealObserver.unobserve(el);
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach((el, i) => {
  const siblings = el.parentElement ? Array.from(el.parentElement.querySelectorAll('.reveal')) : [];
  const sibIndex = siblings.indexOf(el);
  el.dataset.delay = sibIndex * 80;
  el.style.transitionDelay = `${sibIndex * 0.06}s`;
  revealObserver.observe(el);
});

/* ── Parallax on fullbleed ── */
const fullbleedImg = document.querySelector('.fullbleed__img');
if (fullbleedImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const rect = fullbleedImg.closest('.fullbleed').getBoundingClientRect();
    const progress = -rect.top / (window.innerHeight + rect.height);
    const shift = progress * 60;
    fullbleedImg.style.transform = `translateY(${shift}px)`;
  }, { passive: true });
}

/* ── Waitlist form ── */
const form       = document.getElementById('waitlistForm');
const submitBtn  = document.getElementById('submitBtn');
const nameInput  = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const nameError  = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const successMsg = document.getElementById('successMessage');
const formWrap   = document.getElementById('formWrap');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, errorEl) {
  input.classList.add('error');
  errorEl.classList.add('visible');
}

function clearError(input, errorEl) {
  input.classList.remove('error');
  errorEl.classList.remove('visible');
}

nameInput.addEventListener('input', () => {
  if (nameInput.value.trim().length >= 2) clearError(nameInput, nameError);
});
emailInput.addEventListener('input', () => {
  if (validateEmail(emailInput.value.trim())) clearError(emailInput, emailError);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  let valid = true;
  const name  = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name.length < 2) {
    showError(nameInput, nameError);
    valid = false;
  } else {
    clearError(nameInput, nameError);
  }

  if (!validateEmail(email)) {
    showError(emailInput, emailError);
    valid = false;
  } else {
    clearError(emailInput, emailError);
  }

  if (!valid) return;

  submitBtn.classList.add('loading');
  submitBtn.disabled = true;

  /*
   * FORM BACKEND:
   * Replace the setTimeout below with a real fetch() call to Formspree,
   * Netlify Forms, or your own API endpoint.
   *
   * Example with Formspree:
   *   fetch('https://formspree.io/f/YOUR_FORM_ID', {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
   *     body: JSON.stringify({ name, email })
   *   }).then(r => r.ok ? showSuccess() : handleError());
   */
  setTimeout(() => {
    showSuccess();
  }, 1400);
});

function showSuccess() {
  form.style.opacity = '0';
  form.style.transform = 'translateY(-16px)';
  form.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

  setTimeout(() => {
    form.style.display = 'none';
    successMsg.style.display = 'block';

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        successMsg.classList.add('visible');
      });
    });
  }, 500);
}

/* ── Smooth anchor scrolling ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
