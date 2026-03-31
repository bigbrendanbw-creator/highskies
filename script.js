// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== WINDOW SLIDER =====
function updateWindowSlider(val) {
  const num = parseInt(val);
  document.getElementById('windowDisplay').textContent = num === 60 ? '60+' : num;

  // Update slider fill
  const slider = document.getElementById('windowCount');
  const pct = ((num - 1) / 59) * 100;
  slider.style.background = `linear-gradient(to right, #2BB6E8 0%, #2BB6E8 ${pct}%, #d4eaf5 ${pct}%, #d4eaf5 100%)`;

  // Estimate pricing — rough per-window rate + base fee
  // Base: $50, per window: $8-$14 depending on volume
  let low, high;
  if (num <= 5) {
    low = 80;  high = 120;
  } else if (num <= 10) {
    low = 120; high = 180;
  } else if (num <= 15) {
    low = 175; high = 250;
  } else if (num <= 20) {
    low = 240; high = 340;
  } else if (num <= 25) {
    low = 300; high = 420;
  } else if (num <= 30) {
    low = 360; high = 500;
  } else if (num <= 40) {
    low = 440; high = 620;
  } else if (num <= 50) {
    low = 560; high = 780;
  } else {
    low = 700; high = 1000;
  }

  const estimateText = document.getElementById('estimateText');
  estimateText.textContent = `Estimated range: $${low} – $${high}`;

  // Subtle pulse animation on estimate bar
  const bar = document.getElementById('estimateBar');
  bar.style.transform = 'scale(1.02)';
  setTimeout(() => { bar.style.transform = 'scale(1)'; }, 200);
}

// Init slider on load
updateWindowSlider(10);

// ===== FORM SUBMIT =====
function submitForm(e) {
  e.preventDefault();
  const form = document.getElementById('quoteForm');
  const success = document.getElementById('formSuccess');

  // Animate out
  form.style.transition = 'opacity 0.4s, transform 0.4s';
  form.style.opacity = '0';
  form.style.transform = 'translateY(-12px)';

  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'block';
    success.style.opacity = '0';
    success.style.transform = 'translateY(12px)';
    success.style.transition = 'opacity 0.4s, transform 0.4s';

    requestAnimationFrame(() => {
      success.style.opacity = '1';
      success.style.transform = 'translateY(0)';
    });
  }, 400);
}

// ===== SCROLL FADE-IN ANIMATIONS =====
const fadeEls = document.querySelectorAll(
  '.service-card, .plan-card, .area-card, .stat-card, .why-text, .quote-form-container, .section-label, h2'
);

fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => observer.observe(el));

// ===== SMOOTH SCROLL FOR ALL NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
