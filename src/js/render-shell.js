import { SITE_DATA } from './data.js';
import { esc, getCounterpartUrl } from './dom-utils.js';
import { getCartSummary, subscribeCart } from './cart.js';
import { openCookiePreferences, trackEvent } from './analytics.js';

export function renderHeader(lang = 'hu', currentRoute = '/') {
  const mount = document.getElementById('header-mount');
  if (!mount) return;

  const navItems = SITE_DATA.nav[lang] || SITE_DATA.nav.hu;
  const switchHref = getCounterpartUrl(currentRoute, lang);
  const switchLabel = lang === 'hu' ? 'EN' : 'HU';
  const switchFlag = lang === 'hu' ? SITE_DATA.images.gbFlag : SITE_DATA.images.huFlag;
  const cartText = lang === 'hu' ? 'Kosár' : 'Cart';
  const homeHref = lang === 'hu' ? '/' : '/en';
  const summary = getCartSummary(lang);

  mount.innerHTML = `
    <header id="siteHeader" class="fixed top-0 left-0 w-full z-50 transition-all duration-300 py-3 navbar-scrolled">
      <div class="max-w-[1200px] mx-auto px-4 sm:px-8 flex items-center justify-between gap-3">
        <a href="${esc(homeHref)}" class="flex items-center gap-3 shrink-0">
          <img class="h-10 sm:h-11 w-auto" src="${esc(SITE_DATA.images.logo)}" alt="${esc(SITE_DATA.brand.name)}">
        </a>

        <nav class="hidden lg:flex items-center gap-6 text-sm font-medium text-charcoal">
          ${navItems
            .map((item) => {
              const active = item.href === currentRoute;
              return `<a href="${esc(item.href)}" class="hover:text-wine_orange_dark transition-colors ${active ? 'text-wine_orange_deep font-bold' : ''}">${esc(item.label)}</a>`;
            })
            .join('')}
        </nav>

        <div class="flex items-center gap-2 sm:gap-2.5">
          <a href="${esc(switchHref)}" lang="${lang === 'hu' ? 'en' : 'hu'}" class="inline-flex items-center justify-center gap-1.5 h-10 text-xs font-semibold uppercase tracking-wider px-3 sm:px-3.5 rounded-full border border-parchment bg-white hover:border-wine_orange transition-colors text-charcoal">
            <img class="w-4 h-4 rounded-full object-cover" src="${esc(switchFlag)}" alt="${esc(switchLabel)}">
            <span>${esc(switchLabel)}</span>
          </a>

          <button type="button" data-open-cart class="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-gradient-to-r from-wine_orange to-wine_orange_dark hover:from-wine_orange_deep hover:to-charcoal text-white text-xs font-bold uppercase tracking-[1.2px] transition-all shadow-sm cursor-pointer">
            <svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>
            <span class="hidden sm:inline">${esc(cartText)}</span>
            <span data-cart-badge class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-white text-wine_orange_deep text-[11px] font-bold">${summary.totalCount}</span>
          </button>

          <a href="${esc(SITE_DATA.contact.phoneHref)}" data-phone-track class="hidden xl:inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full border border-parchment bg-white hover:border-wine_orange text-charcoal text-xs font-semibold transition-colors">
            <svg class="w-3.5 h-3.5 text-wine_orange_dark" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            <span>${esc(SITE_DATA.contact.phoneDisplay)}</span>
          </a>

          <button id="mobileMenuBtn" type="button" aria-label="Menu" aria-expanded="false" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-parchment bg-white text-charcoal cursor-pointer">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>

      <div id="mobileMenu" class="hidden lg:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-md border-b border-parchment shadow-lg px-5 py-5 flex-col gap-3">
        <div class="flex flex-col gap-2.5 text-sm font-semibold text-charcoal">
          ${navItems
            .map(
              (item) =>
                `<a href="${esc(item.href)}" class="py-1.5 hover:text-wine_orange_dark ${item.href === currentRoute ? 'text-wine_orange_deep' : ''}">${esc(item.label)}</a>`
            )
            .join('')}
          <div class="pt-2 border-t border-parchment flex flex-wrap gap-2">
            <a href="${esc(SITE_DATA.contact.phoneHref)}" data-phone-track class="flex-1 py-2.5 px-4 rounded-full bg-gradient-to-r from-wine_orange to-wine_orange_dark text-white text-center text-xs uppercase tracking-[1.2px]">
              ${esc(SITE_DATA.contact.phoneDisplay)}
            </a>
          </div>
        </div>
      </div>
    </header>
  `;

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const hidden = mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!hidden));
    });
  }

  subscribeCart((next) => {
    document.querySelectorAll('[data-cart-badge]').forEach((el) => {
      el.textContent = String(next.totalCount);
    });
  });

  mount.querySelectorAll('[data-phone-track]').forEach((a) => {
    a.addEventListener('click', () => trackEvent('phone_click', { location: 'header' }));
  });
}

export function renderFooter(lang = 'hu') {
  const mount = document.getElementById('footer-mount');
  if (!mount) return;

  const isEn = lang === 'en';
  const navItems = SITE_DATA.nav[lang] || SITE_DATA.nav.hu;
  const legal = SITE_DATA.legal[lang] || SITE_DATA.legal.hu;

  mount.innerHTML = `
    <footer id="footer" class="w-full bg-cream text-slate_copy border-t border-parchment">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 pt-14 pb-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div class="md:col-span-5 space-y-4">
          <div class="flex items-center gap-3">
            <img class="h-11 w-auto" src="${esc(SITE_DATA.images.logo)}" alt="${esc(SITE_DATA.brand.name)}">
            <div>
              <div class="font-serif text-xl font-bold tracking-wide text-ink">${esc(SITE_DATA.brand.name)}</div>
              <div class="text-xs uppercase tracking-[1.5px] text-wine_orange_dark font-bold">${esc(isEn ? SITE_DATA.brand.taglineEn : SITE_DATA.brand.taglineHu)}</div>
            </div>
          </div>
          <p class="text-sm text-slate_copy leading-relaxed max-w-sm">
            ${esc(
              isEn
                ? 'Small-batch, numbered volcanic white wines from the basalt slopes of Badacsony, crafted by Zsófia Laposa.'
                : 'Kis szériás, számozott vulkáni fehérborok Badacsony bazaltos lejtőiről, Laposa Zsófi butikborászatából.'
            )}
          </p>
          <div class="flex flex-col gap-1.5 text-sm">
            <a href="${esc(SITE_DATA.contact.phoneHref)}" data-phone-track class="text-wine_orange_deep hover:text-ink font-bold transition-colors w-fit">${esc(SITE_DATA.contact.phoneDisplay)}</a>
            <a href="mailto:${esc(SITE_DATA.contact.emailPrimary)}" class="text-ink hover:text-wine_orange_dark transition-colors w-fit">${esc(SITE_DATA.contact.emailPrimary)}</a>
            <span class="text-xs text-slate_copy">${esc(SITE_DATA.contact.address)}</span>
          </div>
          <div class="flex items-center gap-3 pt-1">
            <a href="${esc(SITE_DATA.contact.facebookUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="p-2.5 rounded-full bg-white border border-parchment hover:border-wine_orange transition-colors" aria-label="Facebook">
              <img class="w-4 h-4" src="${esc(SITE_DATA.images.facebookIcon)}" alt="Facebook">
            </a>
            <a href="${esc(SITE_DATA.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer nofollow" class="p-2.5 rounded-full bg-white border border-parchment hover:border-wine_orange transition-colors" aria-label="Instagram">
              <img class="w-4 h-4" src="${esc(SITE_DATA.images.instagramIcon)}" alt="Instagram">
            </a>
            <a href="${esc(SITE_DATA.contact.vineroofUrl)}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 rounded-full bg-white border border-parchment text-xs font-semibold text-ink hover:border-wine_orange hover:text-wine_orange_deep transition-colors">
              Vine&amp;Roof
            </a>
          </div>
        </div>

        <div class="md:col-span-3 space-y-3 text-sm">
          <div class="text-xs uppercase tracking-[1.5px] text-wine_orange_dark font-bold">${isEn ? 'Navigation' : 'Navigáció'}</div>
          <ul class="space-y-2.5 text-ink">
            ${navItems.map((i) => `<li><a href="${esc(i.href)}" class="hover:text-wine_orange_dark transition-colors">${esc(i.label)}</a></li>`).join('')}
          </ul>
        </div>

        <div class="md:col-span-4 space-y-3 text-sm">
          <div class="text-xs uppercase tracking-[1.5px] text-wine_orange_dark font-bold">${isEn ? 'Information & Legal' : 'Információk & Jogi adatok'}</div>
          <ul class="space-y-2.5 text-ink">
            <li><button type="button" data-footer-info="imprint" class="text-left hover:text-wine_orange_dark transition-colors cursor-pointer">${esc(legal.imprint.title)}</button></li>
            <li><button type="button" data-footer-info="shipping" class="text-left hover:text-wine_orange_dark transition-colors cursor-pointer">${esc(legal.shipping.title)}</button></li>
            <li><button type="button" data-footer-info="privacy" class="text-left hover:text-wine_orange_dark transition-colors cursor-pointer">${esc(legal.privacy.title)}</button></li>
            <li><button type="button" data-footer-info="cookies" class="text-left hover:text-wine_orange_dark transition-colors cursor-pointer">${esc(legal.cookies.title)}</button></li>
          </ul>
        </div>
      </div>

      <div class="wine-orange-hero text-white">
        <div class="max-w-[1200px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/95">
          <div>Copyright © ${esc(SITE_DATA.brand.copyrightYear)} <span class="font-bold">${esc(SITE_DATA.brand.name)}</span> · 18+</div>
          <a href="${esc(SITE_DATA.brand.credit.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-3 opacity-95 hover:opacity-100 transition-opacity">
            <span>${esc(isEn ? SITE_DATA.brand.credit.labelEn : SITE_DATA.brand.credit.labelHu)}</span>
            <img class="h-11 sm:h-12 w-auto object-contain" src="${esc(SITE_DATA.brand.credit.logo)}" alt="${esc(SITE_DATA.brand.credit.name)}">
          </a>
        </div>
      </div>
    </footer>
  `;

  initFooterInfoModal(lang);
}

function initFooterInfoModal(lang) {
  const modalMount = document.getElementById('footer-modal-mount');
  if (!modalMount) return;

  modalMount.innerHTML = `
    <div id="footerInfoModal" role="dialog" aria-modal="true" aria-labelledby="footerInfoModalTitle" class="hidden fixed inset-0 z-[110] bg-black/65 backdrop-blur-sm items-center justify-center p-4">
      <div class="bg-white text-slate_copy max-w-xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-6 sm:p-8 relative shadow-2xl border border-parchment">
        <button id="footerInfoModalClose" type="button" aria-label="Close" class="absolute top-5 right-5 w-9 h-9 rounded-full bg-linen border border-parchment hover:border-wine_orange text-charcoal flex items-center justify-center cursor-pointer text-xl leading-none">&times;</button>
        <h3 id="footerInfoModalTitle" class="font-serif font-bold text-2xl sm:text-3xl text-ink pr-10 mb-4"></h3>
        <div id="footerInfoModalBody" class="space-y-3 text-sm sm:text-[15px] leading-relaxed text-slate_copy"></div>
        <div id="footerInfoModalActions" class="hidden pt-5 mt-5 border-t border-parchment flex flex-wrap gap-3"></div>
      </div>
    </div>
  `;

  const modal = document.getElementById('footerInfoModal');
  const titleEl = document.getElementById('footerInfoModalTitle');
  const bodyEl = document.getElementById('footerInfoModalBody');
  const actionsEl = document.getElementById('footerInfoModalActions');
  const closeBtn = document.getElementById('footerInfoModalClose');
  const dict = SITE_DATA.legal[lang] || SITE_DATA.legal.hu;

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  const openModal = (key) => {
    const entry = dict[key];
    if (!entry) return;
    titleEl.textContent = entry.title;
    bodyEl.replaceChildren(
      ...entry.paragraphs.map((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        return p;
      })
    );
    actionsEl.replaceChildren();
    if (entry.link) {
      const a = document.createElement('a');
      a.href = entry.link.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = entry.link.label;
      a.className = 'btn-primary';
      actionsEl.appendChild(a);
    }
    if (entry.cookieBtnLabel) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = entry.cookieBtnLabel;
      b.className = 'btn-primary';
      b.addEventListener('click', () => {
        closeModal();
        openCookiePreferences();
      });
      actionsEl.appendChild(b);
    }
    actionsEl.classList.toggle('hidden', actionsEl.children.length === 0);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  };

  document.querySelectorAll('[data-footer-info]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.getAttribute('data-footer-info')));
  });
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
}

export function renderAgeModal(lang = 'hu') {
  const mount = document.getElementById('age-modal-mount');
  if (!mount) return;
  try {
    if (localStorage.getItem('winesofi_age_ok') === '1' || document.cookie.includes('ageVerification=true')) {
      return;
    }
  } catch {
    // proceed to render modal if storage blocked
  }

  const isEn = lang === 'en';
  mount.innerHTML = `
    <div id="ageModalOverlay" class="fixed inset-0 z-[130] bg-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="bg-linen border-2 border-wine_orange/50 rounded-3xl max-w-md w-full p-8 text-center shadow-2xl space-y-5">
        <span class="eyebrow-pill">Wine&amp;Sofi · 18+</span>
        <h2 class="title text-2xl sm:text-3xl">${isEn ? 'Are you 18 or older?' : 'Elmúltál már 18 éves?'}</h2>
        <p class="basic-text">
          ${isEn ? 'You must be of legal drinking age in your country to browse and order wines from our boutique winery.' : 'A weboldal megtekintéséhez és a borrendeléshez legalább 18 évesnek kell lenned.'}
        </p>
        <div class="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button id="ageAcceptBtn" type="button" class="btn-orange w-full sm:w-auto">
            ${isEn ? 'Yes, I am 18+' : 'Igen, elmúltam 18 éves'}
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.style.overflow = 'hidden';
  document.getElementById('ageAcceptBtn')?.addEventListener('click', () => {
    try {
      localStorage.setItem('winesofi_age_ok', '1');
      document.cookie = 'ageVerification=true; max-age=31536000; path=/';
    } catch {
      // ignore
    }
    document.body.style.overflow = '';
    mount.innerHTML = '';
  });
}

export function renderFloatingCta(lang = 'hu') {
  const mount = document.getElementById('floating-cta-mount');
  if (!mount) return;
  const isEn = lang === 'en';

  mount.innerHTML = `
    <div id="floatingCtaContainer" class="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2.5 transition-all duration-300">
      <button type="button" data-open-cart id="floatingCartBtn" class="hidden items-center justify-center gap-2 h-11 px-4 rounded-full bg-white/95 backdrop-blur-md border-2 border-wine_orange hover:bg-wine_orange text-wine_orange_deep hover:text-white text-xs sm:text-sm font-bold shadow-xl transition-all cursor-pointer">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18"/></svg>
        <span>${isEn ? 'Cart' : 'Kosár'} (<span data-cart-badge>0</span>)</span>
      </button>
      <a href="${esc(SITE_DATA.contact.phoneHref)}" data-phone-track class="inline-flex items-center justify-center gap-2 h-11 px-4 sm:px-5 rounded-full bg-white/95 backdrop-blur-md border-2 border-wine_orange hover:bg-charcoal hover:border-charcoal text-charcoal hover:text-white text-xs sm:text-sm font-bold shadow-xl transition-all hover:-translate-y-0.5">
        <svg class="w-4 h-4 text-wine_orange_dark" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
        <span class="hidden sm:inline">${esc(SITE_DATA.contact.phoneDisplay)}</span>
        <span class="sm:hidden">${isEn ? 'Call' : 'Hívás'}</span>
      </a>
    </div>
  `;

  const floatingContainer = document.getElementById('floatingCtaContainer');
  const footerEl = document.getElementById('footer');
  if (floatingContainer && footerEl && 'IntersectionObserver' in window) {
    const footerObserver = new IntersectionObserver(
      (entries) => {
        const atBottom = entries[0]?.isIntersecting;
        floatingContainer.classList.toggle('opacity-0', Boolean(atBottom));
        floatingContainer.classList.toggle('pointer-events-none', Boolean(atBottom));
        floatingContainer.classList.toggle('translate-y-3', Boolean(atBottom));
      },
      { threshold: 0.15 }
    );
    footerObserver.observe(footerEl);
  }

  const syncFloating = (summary) => {
    const btn = document.getElementById('floatingCartBtn');
    if (!btn) return;
    btn.classList.toggle('hidden', summary.totalCount === 0);
    btn.classList.toggle('inline-flex', summary.totalCount > 0);
  };
  syncFloating(getCartSummary(lang));
  subscribeCart(syncFloating);
}
