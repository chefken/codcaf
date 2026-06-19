// ============================================================
// Finch Cafe N Cakes — minimal progressive-enhancement JS.
// Nothing here is required for the page to render or read;
// it only upgrades interaction (mobile nav, sticky header state).
// ============================================================

(function () {
  // ---- Mobile nav toggle ----
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('primaryNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu after a nav link is clicked (mobile only)
    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Header background on scroll ----
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Scroll reveal ----
  // Elements with .reveal start hidden/lowered (see base.css); once 15%
  // visible, add .is-visible and stop watching (one-shot, not re-triggered).
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    // No IntersectionObserver support — just show everything, no harm done.
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ---- Sliding tab indicator (cafe menu) ----
  // Pure decoration on top of the radio/label tabs, which already work
  // without this. Positions a gold underline beneath whichever label
  // is currently checked, and re-measures on resize.
  const tabList = document.querySelector('.menu-tabs__list');
  const indicator = document.getElementById('tabIndicator');
  const tabInputs = document.querySelectorAll('.menu-tabs input[type="radio"]');

  function moveIndicator() {
    if (!tabList || !indicator) return;
    const checked = document.querySelector('.menu-tabs input[type="radio"]:checked');
    const label = checked && document.querySelector(`label[for="${checked.id}"]`);
    if (!label) return;
    const listRect = tabList.getBoundingClientRect();
    const labelRect = label.getBoundingClientRect();
    indicator.style.width = `${labelRect.width}px`;
    indicator.style.transform = `translateX(${labelRect.left - listRect.left}px)`;
  }

  if (tabInputs.length) {
    tabInputs.forEach((input) => input.addEventListener('change', moveIndicator));
    window.addEventListener('resize', moveIndicator);
    // Run after fonts/layout settle, not just on DOMContentLoaded
    window.addEventListener('load', moveIndicator);
    moveIndicator();
  }
})();