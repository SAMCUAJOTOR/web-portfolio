// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav__links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== Scroll reveal =====
const revealTargets = document.querySelectorAll(
  '.about__grid, .work__item, .skills__group, .contact__box'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => observer.observe(el));

// ===== Active nav link (multi-page) =====
// Each section now lives on its own page, so the active link is set once
// on load by matching the current filename, instead of tracking scroll position.
const navAnchors = document.querySelectorAll('.nav__links a');
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

navAnchors.forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage) {
    a.style.color = 'var(--pink)';
  }
});
