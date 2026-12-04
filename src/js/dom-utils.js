import { SITE_DATA } from './data.js';

export function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getCounterpartUrl(currentRoute = '/', lang = 'hu') {
  const pairs = SITE_DATA.routePairs;
  if (lang === 'hu') {
    return pairs[currentRoute] || '/en';
  }
  const found = Object.entries(pairs).find(([, enPath]) => enPath === currentRoute);
  return found ? found[0] : '/';
}

export function showToast(message, isError = false) {
  // Suppress toast while slide-over cart drawer is already open on top-right
  const cartOpen = document.getElementById('cartDrawerBackdrop')?.classList.contains('flex');
  if (cartOpen && !isError) return;

  let toast = document.getElementById('winesofiToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'winesofiToast';
    toast.className =
      'fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-[120] max-w-sm px-5 py-3.5 rounded-2xl shadow-xl border text-xs sm:text-sm font-semibold transition-all duration-300 translate-y-2 opacity-0 pointer-events-none';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = isError
    ? 'fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-[120] max-w-sm px-5 py-3.5 rounded-2xl shadow-xl border border-fiora_red bg-white text-fiora_red text-xs sm:text-sm font-semibold transition-all duration-300'
    : 'fixed bottom-20 left-4 sm:bottom-6 sm:left-6 z-[120] max-w-sm px-5 py-3.5 rounded-2xl shadow-xl border border-wine_orange bg-charcoal text-white text-xs sm:text-sm font-semibold transition-all duration-300';

  clearTimeout(window.__winesofiToastTimer);
  window.__winesofiToastTimer = setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2', 'pointer-events-none');
  }, 3400);
}

export function initRevealObserver() {
  const sections = document.querySelectorAll('.reveal-section');
  if (!('IntersectionObserver' in window)) {
    sections.forEach((s) => s.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  sections.forEach((s) => observer.observe(s));
}
