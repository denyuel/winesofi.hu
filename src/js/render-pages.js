import { SITE_DATA } from './data.js';
import { BLOG_POSTS, CONTENT_PAGES } from './blog-data.js';
import { esc, showToast } from './dom-utils.js';
import { addToCart, clearCart, formatHuf, getCartSummary, subscribeCart, updateCartQty } from './cart.js';
import { openCartDrawer } from './render-cart.js';
import { trackEvent } from './analytics.js';

function bindAddToCartButtons(root, lang) {
  root.querySelectorAll('[data-add-product]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-add-product');
      const res = addToCart(id, lang, 1);
      if (!res.ok) {
        if (res.message) showToast(res.message, true);
        return;
      }
      showToast(
        lang === 'en' ? `Added to cart: ${res.product.title}` : `Kosárba téve: ${res.product.title}`
      );
      if (btn.hasAttribute('data-open-on-add')) {
        openCartDrawer();
      }
    });
  });

  root.querySelectorAll('[data-card-dec]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-card-dec'), -1, lang))
  );
  root.querySelectorAll('[data-card-inc]').forEach((btn) =>
    btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-card-inc'), 1, lang))
  );
}

function renderContactSectionHtml(lang = 'hu') {
  const isEn = lang === 'en';
  return `
    <section id="contact" class="py-16 sm:py-20 bg-white border-t border-parchment reveal-section">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
        <div class="text-center max-w-2xl mx-auto">
          <span class="eyebrow-pill mb-3">${isEn ? 'Direct Contact' : 'Közvetlen egyeztetés'}</span>
          <h2 class="title text-3xl sm:text-4xl">${isEn ? 'Order inquiry, tasting, or corporate gifting' : 'Kérdésed van, vagy céges ajándékot keresel?'}</h2>
          <div class="section-divider"></div>
          <p class="basic-text mt-4">
            ${
              isEn
                ? 'Call directly, message us on WhatsApp, or write a message — we respond personally.'
                : 'Hívj minket közvetlenül, írj WhatsAppon, vagy küldj üzenetet az alábbi űrlapon — személyesen válaszolunk!'
            }
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="${esc(SITE_DATA.contact.phoneHref)}" data-phone-track class="group bg-linen border border-parchment hover:border-wine_orange rounded-2xl p-5 flex items-center gap-4 transition-all hover:shadow-md">
            <div class="w-11 h-11 rounded-2xl bg-wine_orange/15 text-wine_orange_dark group-hover:bg-wine_orange group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
            </div>
            <div class="min-w-0">
              <div class="text-[11px] font-bold uppercase tracking-[1.3px] text-wine_orange_dark">${isEn ? 'Direct Phone' : 'Telefonhívás'}</div>
              <div class="font-serif font-bold text-lg text-ink">${esc(SITE_DATA.contact.phoneDisplay)}</div>
            </div>
          </a>

          <a href="${esc(SITE_DATA.contact.whatsappHref)}" target="_blank" rel="noopener noreferrer" class="group bg-linen border border-parchment hover:border-wine_orange rounded-2xl p-5 flex items-center gap-4 transition-all hover:shadow-md">
            <div class="w-11 h-11 rounded-2xl bg-wine_orange/15 text-wine_orange_dark group-hover:bg-wine_orange group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>
            </div>
            <div class="min-w-0">
              <div class="text-[11px] font-bold uppercase tracking-[1.3px] text-wine_orange_dark">WhatsApp</div>
              <div class="font-serif font-bold text-lg text-ink">${isEn ? 'Quick Chat' : 'Gyors üzenet'}</div>
            </div>
          </a>

          <a href="mailto:${esc(SITE_DATA.contact.emailPrimary)}" class="group bg-linen border border-parchment hover:border-wine_orange rounded-2xl p-5 flex items-center gap-4 transition-all hover:shadow-md">
            <div class="w-11 h-11 rounded-2xl bg-wine_orange/15 text-wine_orange_dark group-hover:bg-wine_orange group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </div>
            <div class="min-w-0">
              <div class="text-[11px] font-bold uppercase tracking-[1.3px] text-wine_orange_dark">E-mail</div>
              <div class="font-serif font-bold text-base sm:text-lg text-ink truncate">${esc(SITE_DATA.contact.emailPrimary)}</div>
            </div>
          </a>
        </div>

        <form id="contactForm" class="bg-linen border border-parchment rounded-3xl p-6 sm:p-8 shadow-sm">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-5 space-y-4">
              <div>
                <label class="block pl-1 pb-1.5 text-ink text-xs font-semibold tracking-[1.2px] uppercase" for="name">${isEn ? 'Name' : 'Név'}</label>
                <input class="w-full h-12 basic-text bg-white border border-parchment rounded-2xl px-4 focus:outline-none focus:border-wine_orange" type="text" id="name" name="name" placeholder="${isEn ? 'Your full name' : 'Teljes neved'}" required>
              </div>
              <div>
                <label class="block pl-1 pb-1.5 text-ink text-xs font-semibold tracking-[1.2px] uppercase" for="email">E-mail</label>
                <input class="w-full h-12 basic-text bg-white border border-parchment rounded-2xl px-4 focus:outline-none focus:border-wine_orange" type="email" id="email" name="email" placeholder="pelda@email.hu" required>
              </div>
              <div>
                <label class="block pl-1 pb-1.5 text-ink text-xs font-semibold tracking-[1.2px] uppercase" for="tel">${isEn ? 'Phone' : 'Telefonszám'}</label>
                <input class="w-full h-12 basic-text bg-white border border-parchment rounded-2xl px-4 focus:outline-none focus:border-wine_orange" type="tel" id="tel" name="tel" placeholder="+36 20 ..." required>
              </div>
              <div class="sr-only" aria-hidden="true">
                <input type="text" id="url" name="url" tabindex="-1" autocomplete="off">
              </div>
            </div>
            <div class="lg:col-span-7 flex flex-col">
              <label class="block pl-1 pb-1.5 text-ink text-xs font-semibold tracking-[1.2px] uppercase" for="message">${isEn ? 'Message' : 'Üzenet'}</label>
              <textarea id="message" name="message" rows="7" required placeholder="${isEn ? 'How can we help? (Wine order, corporate gift quote, tasting, course...)' : 'Írd meg bátran kérésedet (borrendelés, céges ajándék ajánlat, képzés vagy borkóstoló)...'}" class="w-full flex-1 min-h-[12rem] basic-text bg-white border border-parchment rounded-2xl resize-none p-4 focus:outline-none focus:border-wine_orange"></textarea>
            </div>
          </div>

          <div id="contactFormFeedback" class="hidden mt-5 rounded-2xl p-4 text-sm font-medium text-center"></div>

          <div class="mt-6 pt-5 border-t border-parchment flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <span class="text-xs text-slate_copy">${esc(SITE_DATA.contact.address)} · ${esc(SITE_DATA.contact.emailOrders)}</span>
            <button type="submit" id="contactSubmitBtn" class="btn-orange">
              ${isEn ? 'Send Message' : 'Üzenet elküldése'}
            </button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function bindContactForm(lang = 'hu') {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const isEn = lang === 'en';
  const feedback = document.getElementById('contactFormFeedback');
  const submitBtn = document.getElementById('contactSubmitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    if (fd.get('url')) return;

    submitBtn.disabled = true;
    try {
      const res = await fetch(`https://submit-form.com/${SITE_DATA.contact.formsparkId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fd.get('name'),
          email: fd.get('email'),
          tel: fd.get('tel'),
          message: fd.get('message')
        })
      });
      if (!res.ok) throw new Error('Form error');
      feedback.textContent = isEn
        ? 'Your message has been sent! We will get back to you shortly.'
        : 'Az üzenetet sikeresen elküldtük! Hamarosan jelentkezünk a megadott elérhetőségeken.';
      feedback.className = 'mt-5 rounded-2xl p-4 text-sm font-semibold text-center bg-emerald-50 text-emerald-800 border border-emerald-200';
      feedback.classList.remove('hidden');
      form.reset();
      trackEvent('generate_lead', { source: 'contact_form' });
    } catch {
      feedback.textContent = isEn
        ? 'Could not send message. Please call us directly!'
        : 'Hiba történt a küldés során. Kérjük, hívj minket közvetlenül telefonon!';
      feedback.className = 'mt-5 rounded-2xl p-4 text-sm font-semibold text-center bg-fiora_red/15 text-fiora_red border border-fiora_red/30';
      feedback.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
    }
  });
}

function productCardHtml(p, qtyInCart, lang) {
  const isEn = lang === 'en';
  const out = p.outOfStock;

  return `
    <article class="bg-white border ${p.isBundle ? 'border-wine_orange ring-1 ring-wine_orange/30' : 'border-parchment'} rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all ${out ? 'opacity-80' : ''}">
      <div>
        <div class="relative bg-linen rounded-2xl h-64 flex items-center justify-center p-4 mb-5 overflow-hidden">
          ${
            p.badge
              ? `<span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                  p.isBundle ? 'bg-wine_orange text-white' : 'bg-white/95 text-charcoal border border-parchment'
                }">${esc(p.badge)}</span>`
              : ''
          }
          <img src="${esc(p.image)}" alt="${esc(p.title)}" class="max-h-56 w-auto object-contain ${out ? 'grayscale opacity-60' : ''}" loading="lazy">
        </div>
        <div class="text-xs font-bold uppercase tracking-[1.2px] text-wine_orange_dark mb-1">${esc(p.meta || '')}</div>
        <h3 class="title text-xl sm:text-2xl mb-2.5">${esc(p.title)}</h3>
        <p class="basic-text text-sm mb-5">${esc(p.description)}</p>
      </div>

      <div class="pt-4 border-t border-parchment flex items-center justify-between gap-3">
        <div>
          <div class="text-[11px] uppercase tracking-wider text-slate_copy">${isEn ? 'Price' : 'Ár'}</div>
          <div class="font-serif font-bold text-xl text-ink">${out ? (isEn ? 'Sold out' : 'Elfogyott') : formatHuf(p.price, lang)}</div>
        </div>
        ${
          out
            ? `<button disabled class="px-5 py-2.5 rounded-full bg-parchment text-slate_copy text-xs font-bold uppercase tracking-wider cursor-not-allowed">${isEn ? 'Sold out' : 'Elfogyott'}</button>`
            : qtyInCart > 0
            ? `<div class="inline-flex items-center gap-2 bg-charcoal text-white rounded-full px-2 py-1.5 shadow-sm">
                 <button type="button" data-card-dec="${esc(p.id)}" class="w-7 h-7 rounded-full hover:bg-wine_orange font-bold cursor-pointer">-</button>
                 <span class="text-xs font-bold min-w-[20px] text-center">${qtyInCart}</span>
                 <button type="button" data-card-inc="${esc(p.id)}" class="w-7 h-7 rounded-full hover:bg-wine_orange font-bold cursor-pointer">+</button>
               </div>`
            : `<button type="button" data-add-product="${esc(p.id)}" class="btn-primary !px-5 !py-2.5 !text-xs">
                 ${isEn ? 'Add to Cart' : 'Kosárba'}
               </button>`
        }
      </div>
    </article>
  `;
}

export function renderHome(lang = 'hu') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';
  const h = SITE_DATA.hero[lang];
  const hs = SITE_DATA.homeSections[lang];
  const featuredWines = SITE_DATA.products[lang].filter((p) => p.category === 'wine' && !p.outOfStock);
  const bundle = SITE_DATA.products[lang].find((p) => p.isBundle);
  const posts = BLOG_POSTS.filter((p) => (p.language || 'hu') === lang).slice(0, 2);

  mount.innerHTML = `
    <!-- Atmospheric Wine&Sofi Hero (Original sky/sunset vineyard + luxury amber-charcoal scrim) -->
    <section class="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-charcoal text-white">
      <div class="absolute inset-0 z-0">
        <img src="${esc(SITE_DATA.images.heroBg)}" alt="Badacsony" class="w-full h-full object-cover opacity-70">
        <div class="absolute inset-0" style="background: linear-gradient(110deg, rgba(29, 29, 27, 0.82) 0%, rgba(29, 29, 27, 0.52) 55%, rgba(208, 124, 31, 0.35) 100%);"></div>
      </div>

      <div class="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[1.5px] bg-black/35 backdrop-blur-md text-champagne_light border border-wine_orange/60">
            ${esc(h.eyebrow)}
          </span>
          <h1 class="font-serif font-bold text-white text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] tracking-tight drop-shadow-sm">
            ${esc(h.title)} <span class="text-wine_orange italic font-semibold">${esc(h.titleAccent)}</span>
          </h1>
          <p class="text-white/95 text-base sm:text-[17px] leading-relaxed max-w-xl mx-auto lg:mx-0">
            ${esc(h.subtitle)}
          </p>
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
            <a href="${esc(h.primaryCta.href)}" class="btn-orange">${esc(h.primaryCta.label)}</a>
            ${
              bundle
                ? `<button type="button" data-add-product="${esc(bundle.id)}" data-open-on-add class="px-6 py-3.5 rounded-full border border-white/40 bg-white/15 backdrop-blur-md hover:bg-white hover:text-charcoal text-white text-xs sm:text-sm font-semibold uppercase tracking-[1.2px] transition-all cursor-pointer">${esc(h.bundleCta.label)}</button>`
                : ''
            }
          </div>
          <div class="grid grid-cols-2 sm:flex sm:flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-white/90">
            ${h.highlights
              .map(
                (item) => `<span class="inline-flex items-center gap-2"><span class="w-1.5 h-1.5 rounded-full bg-wine_orange"></span>${esc(item)}</span>`
              )
              .join('')}
          </div>
        </div>

        <div class="lg:col-span-5 grid grid-cols-3 gap-3 items-end">
          ${h.bottles
            .map(
              (b) => `
            <a href="${esc(h.primaryCta.href)}" class="group flex flex-col items-center text-center bg-white/15 backdrop-blur-md border border-white/20 hover:border-wine_orange rounded-3xl p-3 sm:p-4 transition-all hover:-translate-y-1">
              <img src="${esc(b.image)}" alt="${esc(b.name)}" class="h-36 sm:h-48 w-auto object-contain mb-3 drop-shadow-xl">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${esc(b.colorClass)} mb-1">${esc(b.grape)}</span>
              <div class="font-serif font-bold text-xs sm:text-sm text-white">${esc(b.name)}</div>
              <div class="text-[11px] text-champagne_light font-semibold mt-0.5">${esc(b.price)}</div>
            </a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Featured Wines & 3-Bottle Bundle Spotlight -->
    <section class="py-16 sm:py-20 bg-linen reveal-section">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        <div class="text-center max-w-2xl mx-auto">
          <span class="eyebrow-pill mb-3">${esc(hs.winesEyebrow)}</span>
          <h2 class="title text-3xl sm:text-4xl">${esc(hs.winesTitle)}</h2>
          <div class="section-divider"></div>
          <p class="basic-text mt-4">${esc(hs.winesSubtitle)}</p>
        </div>

        ${
          bundle
            ? `<div class="bg-white border-2 border-wine_orange/40 rounded-3xl p-6 sm:p-8 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                 <div class="lg:col-span-3 flex justify-center bg-linen rounded-2xl p-4">
                   <img src="${esc(bundle.image)}" alt="${esc(bundle.title)}" class="h-44 object-contain">
                 </div>
                 <div class="lg:col-span-6 space-y-2.5">
                   <span class="eyebrow-pill">${esc(hs.bundleBanner.badge)}</span>
                   <h3 class="title text-2xl sm:text-3xl">${esc(hs.bundleBanner.title)}</h3>
                   <p class="basic-text">${esc(hs.bundleBanner.description)}</p>
                 </div>
                 <div class="lg:col-span-3 flex flex-col items-start lg:items-end gap-3">
                   <div class="font-serif font-bold text-3xl text-ink">${esc(hs.bundleBanner.price)}</div>
                   <button type="button" data-add-product="${esc(bundle.id)}" data-open-on-add class="btn-orange w-full lg:w-auto">${esc(hs.bundleBanner.ctaLabel)}</button>
                   <a href="${esc(h.primaryCta.href)}" class="text-xs font-semibold text-wine_orange_dark underline">${esc(hs.bundleBanner.detailsLabel)} &rarr;</a>
                 </div>
               </div>`
            : ''
        }

        <div id="homeWineGrid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${featuredWines.map((w) => productCardHtml(w, 0, lang)).join('')}
        </div>
      </div>
    </section>

    <!-- Experiences: Signature Wine&Sofi Sunset Orange Gradient Band! -->
    <section class="py-16 sm:py-20 bg-gradient-to-r from-wine_orange to-wine_orange_dark text-white reveal-section">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        <div class="text-center max-w-2xl mx-auto">
          <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[1.5px] bg-black/20 border border-white/25 text-white mb-3">${esc(hs.experiencesEyebrow)}</span>
          <h2 class="font-serif font-bold text-3xl sm:text-4xl text-white">${esc(hs.experiencesTitle)}</h2>
          <div class="w-12 h-[3px] bg-white/70 rounded-full mx-auto mt-3"></div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${hs.experiences
            .map(
              (exp) => `
            <div class="bg-white text-slate_copy border border-white/20 rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch shadow-xl hover:-translate-y-0.5 transition-all">
              <div class="sm:col-span-5 min-h-[220px]">
                <img src="${esc(exp.image)}" alt="${esc(exp.title)}" class="w-full h-full object-cover" loading="lazy">
              </div>
              <div class="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-4">
                <div>
                  <div class="text-xs font-bold uppercase tracking-[1.4px] text-wine_orange_dark">${esc(exp.category)}</div>
                  <h3 class="font-script text-3xl text-ink mt-1 mb-2">${esc(exp.title)}</h3>
                  <p class="basic-text text-sm">${esc(exp.text)}</p>
                </div>
                <a href="${esc(exp.href)}" class="btn-primary !px-5 !py-2.5 !text-xs w-fit">${esc(exp.cta)} &rarr;</a>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- Winemaker Story (Nordic Light Pure White Band with Wine&Sofi Orange Accent) -->
    <section class="bg-white text-slate_copy py-16 sm:py-20 reveal-section overflow-hidden border-b border-parchment">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div class="lg:col-span-5 relative max-w-md mx-auto lg:max-w-none w-full">
          <div class="relative z-10 rounded-[24px] overflow-hidden shadow-xl border border-parchment aspect-[4/5]">
            <img src="${esc(SITE_DATA.images.bioPhoto)}" alt="${esc(hs.bio.name)}" class="w-full h-full object-cover" loading="lazy">
          </div>
          <div class="hidden sm:block absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl bg-gradient-to-br from-wine_orange to-wine_orange_dark z-0"></div>
        </div>

        <div class="lg:col-span-7 space-y-5">
          <span class="eyebrow-pill">
            ${esc(hs.bio.eyebrow)}
          </span>
          <h2 class="text-4xl sm:text-5xl font-script text-wine_orange_dark">${esc(hs.bio.name)}</h2>
          <div class="text-xs uppercase tracking-[2px] text-ink font-bold">${esc(hs.bio.role)}</div>
          ${hs.bio.paragraphs.map((p) => `<p class="text-slate_copy text-[15px] leading-relaxed">${esc(p)}</p>`).join('')}
          <blockquote class="font-serif italic text-lg text-ink border-l-4 border-wine_orange bg-linen px-5 py-4 rounded-r-2xl">
            ${esc(hs.bio.quote)}
          </blockquote>
          <div class="grid sm:grid-cols-2 gap-4 pt-2">
            ${hs.bio.pillars
              .map(
                (pil) => `
              <div class="bg-linen border border-parchment rounded-2xl p-4">
                <div class="font-semibold text-ink text-sm mb-1">${esc(pil.title)}</div>
                <p class="text-slate_copy text-xs leading-relaxed">${esc(pil.text)}</p>
              </div>`
              )
              .join('')}
          </div>
          <div class="pt-2">
            <a href="${esc(hs.bio.cta.href)}" class="btn-primary">${esc(hs.bio.cta.label)}</a>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Blog Posts -->
    <section class="py-16 sm:py-20 bg-linen reveal-section">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span class="eyebrow-pill mb-2">${esc(hs.blogEyebrow)}</span>
            <h2 class="title text-3xl sm:text-4xl">${esc(hs.blogTitle)}</h2>
          </div>
          <a href="${esc(isEn ? '/en/blog' : '/blog')}" class="btn-outline !text-xs w-fit">${esc(hs.blogCta)} &rarr;</a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${posts
            .map(
              (post) => `
            <article class="bg-white border border-parchment rounded-3xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
              <img src="${esc(post.image)}" alt="${esc(post.title)}" class="w-full h-56 object-cover" loading="lazy">
              <div class="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div class="text-xs font-semibold text-wine_orange_dark mb-1.5">${esc(post.date)}</div>
                  <h3 class="title text-xl sm:text-2xl mb-2">${esc(post.title)}</h3>
                  <p class="basic-text text-sm line-clamp-3">${esc(post.summary)}</p>
                </div>
                <a href="${esc(post.slug)}" class="text-xs font-bold uppercase tracking-wider text-charcoal hover:text-wine_orange_dark">${isEn ? 'Read article' : 'Elolvasom'} &rarr;</a>
              </div>
            </article>`
            )
            .join('')}
        </div>
      </div>
    </section>

    ${renderContactSectionHtml(lang)}
  `;

  const syncHomeCards = (summary) => {
    const grid = document.getElementById('homeWineGrid');
    if (!grid) return;
    grid.innerHTML = featuredWines
      .map((w) => {
        const found = summary.items.find((i) => i.id === w.id);
        return productCardHtml(w, found ? found.qty : 0, lang);
      })
      .join('');
    bindAddToCartButtons(grid, lang);
  };

  bindAddToCartButtons(mount, lang);
  syncHomeCards(getCartSummary(lang));
  subscribeCart(syncHomeCards);
  bindContactForm(lang);
}

export function renderShop(lang = 'hu') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';
  const allProducts = SITE_DATA.products[lang];
  const bundle = allProducts.find((p) => p.isBundle);
  const b2b = SITE_DATA.b2b[lang];
  let activeCategory = 'all';

  const categories = isEn
    ? [
        { id: 'all', label: 'All' },
        { id: 'wine', label: 'Wines' },
        { id: 'bundle', label: 'Tasting Boxes' },
        { id: 'gift', label: 'Books & Gifts' },
        { id: 'glass', label: 'Glasses' }
      ]
    : [
        { id: 'all', label: 'Összes' },
        { id: 'wine', label: 'Borok' },
        { id: 'bundle', label: 'Kóstolócsomag' },
        { id: 'gift', label: 'Ajándék & Könyv' },
        { id: 'glass', label: 'Poharak' }
      ];

  mount.innerHTML = `
    <section class="relative pt-28 pb-14 bg-charcoal text-white">
      <div class="absolute inset-0 opacity-40"><img src="${esc(SITE_DATA.images.narrowHeroBg)}" alt="" class="w-full h-full object-cover"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/70 to-wine_orange_dark/35"></div>
      <div class="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-4">
        <span class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[1.5px] bg-black/30 border border-wine_orange/50 text-champagne_light">
          ${isEn ? 'Direct from Badacsony · Online Card & Pickup' : 'Közvetlenül Badacsonyból · Bankkártya & Személyes átvétel'}
        </span>
        <h1 class="font-serif font-bold text-4xl sm:text-5xl text-white">${isEn ? 'Wine&Sofi Wine Boutique' : 'Wine&Sofi Borbutik'}</h1>
        <p class="text-white/90 max-w-2xl text-sm sm:text-base leading-relaxed">
          ${
            isEn
              ? 'Order limited numbered vintages with online card checkout (Apple/Google Pay) or free pickup in Badacsony, Budapest & Szeged.'
              : 'Rendelj limitált, számozott badacsonyi tételeket gyors online bankkártyás fizetéssel, vagy ingyenes személyes átvétellel Badacsonyban, Budapesten és Szegeden.'
          }
        </p>
      </div>
    </section>

    <section class="py-12 sm:py-16 bg-linen">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
        <!-- Gift Wrap Live Banner -->
        <div id="shopGiftBanner" class="rounded-2xl p-4 sm:p-5 bg-white border border-wine_orange/40 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"></div>

        <!-- Category Filters -->
        <div class="flex flex-wrap gap-2" id="shopFilterBar">
          ${categories
            .map(
              (c) =>
                `<button type="button" data-cat="${esc(c.id)}" class="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  c.id === 'all' ? 'bg-charcoal text-white shadow-sm' : 'bg-white text-charcoal border border-parchment hover:border-wine_orange'
                }">${esc(c.label)}</button>`
            )
            .join('')}
        </div>

        <!-- Products Grid -->
        <div id="shopGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"></div>

        <!-- B2B Corporate Gift Banner (Signature Wine&Sofi Sunset Orange Gradient!) -->
        <div class="bg-gradient-to-r from-wine_orange to-wine_orange_dark text-white rounded-3xl p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-lg">
          <div class="lg:col-span-8 space-y-2.5">
            <span class="inline-block px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-[1.4px] bg-black/20 border border-white/25 text-white">${esc(b2b.eyebrow)}</span>
            <h2 class="font-serif font-bold text-2xl sm:text-3xl text-white">${esc(b2b.title)}</h2>
            <p class="text-white/95 text-sm leading-relaxed">${esc(b2b.description)}</p>
          </div>
          <div class="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end">
            <button type="button" id="b2bQuoteBtn" class="btn-primary w-full sm:w-auto !bg-charcoal hover:!bg-white hover:!text-charcoal">${esc(b2b.ctaLabel)}</button>
            <a href="${esc(SITE_DATA.contact.phoneHref)}" class="text-xs font-semibold text-white hover:underline">${esc(SITE_DATA.contact.phoneDisplay)}</a>
          </div>
        </div>

        <!-- Delivery & Pickup Cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="bg-white border border-parchment rounded-2xl p-5 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-wine_orange_dark">${isEn ? 'Personal Pickup (0 HUF)' : 'Személyes átvétel (0 Ft)'}</div>
            <p class="basic-text text-sm">${isEn ? 'Badacsony, Budapest and Szeged free of charge by prior arrangement.' : 'Badacsonyban, Budapesten és Szegeden ingyenes, előzetes egyeztetéssel.'}</p>
          </div>
          <div class="bg-white border border-parchment rounded-2xl p-5 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-wine_orange_dark">${isEn ? 'Courier Shipping' : 'Országos kiszállítás'}</div>
            <p class="basic-text text-sm">${isEn ? '1,990 HUF nationwide — free on orders above 35,000 HUF.' : '1 990 Ft Magyarország teljes területére — 35 000 Ft felett ingyenes!'}</p>
          </div>
          <div class="bg-white border border-parchment rounded-2xl p-5 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-wine_orange_dark">${isEn ? 'Free Gift Box' : 'Ajándék díszcsomagolás'}</div>
            <p class="basic-text text-sm">${isEn ? 'Free luxury wrapping automatically unlocked from 3 bottles.' : '3 palack bor választásától a díszdobozt ajándékba adjuk!'}</p>
          </div>
        </div>
      </div>
    </section>

    ${renderContactSectionHtml(lang)}
  `;

  const paintShop = (summary) => {
    const giftBanner = document.getElementById('shopGiftBanner');
    if (giftBanner) {
      if (summary.giftWrapEligible) {
        giftBanner.innerHTML = `
          <div class="text-sm font-semibold text-emerald-700">✓ ${isEn ? 'You have 3+ bottles! Complimentary gift wrapping is unlocked.' : 'Gratulálunk! Elérted a 3+ palackot — az ajándék díszcsomagolás jár a rendelésedhez.'}</div>
          <button type="button" data-open-cart class="btn-orange !px-5 !py-2 !text-xs w-fit">${isEn ? 'Open Cart' : 'Kosár megnyitása'} (${summary.totalCount})</button>
        `;
      } else {
        giftBanner.innerHTML = `
          <div class="text-sm text-slate_copy">${isEn ? 'Tip: Pick our 3-Bottle Tasting Trio or any 3 wines to get <strong class="text-ink">free gift wrapping</strong>!' : 'Tipp: Válaszd a <strong class="text-ink">Badacsonyi Kóstolócsomagot</strong> vagy bármely 3 bort, és a díszcsomagolás <strong class="text-wine_orange_dark">ajándék</strong>!'}</div>
          ${
            bundle
              ? `<button type="button" data-add-product="${esc(bundle.id)}" class="btn-outline !px-4 !py-2 !text-xs w-fit">${isEn ? '+ Add Tasting Trio' : '+ Kóstolócsomag (17 700 Ft)'}</button>`
              : ''
          }
        `;
        bindAddToCartButtons(giftBanner, lang);
      }
    }

    const filtered =
      activeCategory === 'all' ? allProducts : allProducts.filter((p) => p.category === activeCategory);
    const grid = document.getElementById('shopGrid');
    if (grid) {
      grid.innerHTML = filtered
        .map((p) => {
          const found = summary.items.find((i) => i.id === p.id);
          return productCardHtml(p, found ? found.qty : 0, lang);
        })
        .join('');
      bindAddToCartButtons(grid, lang);
    }
  };

  document.querySelectorAll('#shopFilterBar [data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-cat');
      document.querySelectorAll('#shopFilterBar [data-cat]').forEach((b) => {
        const active = b.getAttribute('data-cat') === activeCategory;
        b.className = active
          ? 'px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer bg-charcoal text-white shadow-sm'
          : 'px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer bg-white text-charcoal border border-parchment hover:border-wine_orange';
      });
      paintShop(getCartSummary(lang));
    });
  });

  document.getElementById('b2bQuoteBtn')?.addEventListener('click', () => {
    const msg = document.getElementById('message');
    if (msg) msg.value = b2b.prefillText;
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  paintShop(getCartSummary(lang));
  subscribeCart(paintShop);
  bindContactForm(lang);
}

export function renderContentPage(lang = 'hu', slug = '') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const page = CONTENT_PAGES.find((p) => p.slug === slug);
  if (!page) {
    render404(lang);
    return;
  }

  mount.innerHTML = `
    <section class="relative pt-28 pb-14 bg-charcoal text-white">
      <div class="absolute inset-0 opacity-40"><img src="${esc(SITE_DATA.images.narrowHeroBg)}" alt="" class="w-full h-full object-cover"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/70 to-wine_orange_dark/35"></div>
      <div class="relative z-10 max-w-[1000px] mx-auto px-5 sm:px-8 space-y-3">
        <span class="inline-flex px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[1.4px] bg-black/30 border border-wine_orange/50 text-champagne_light">Wine&amp;Sofi</span>
        <h1 class="font-serif font-bold text-4xl sm:text-5xl text-white">${esc(page.title)}</h1>
        <p class="text-white/90 text-base leading-relaxed max-w-2xl">${esc(page.summary || '')}</p>
      </div>
    </section>

    <section class="py-12 sm:py-16 bg-linen">
      <div class="max-w-[1000px] mx-auto px-5 sm:px-8">
        <div class="bg-white border border-parchment rounded-3xl p-6 sm:p-10 shadow-sm prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-ink">
          ${page.html}
        </div>
      </div>
    </section>

    ${renderContactSectionHtml(lang)}
  `;
  bindContactForm(lang);
}

export function renderBlogList(lang = 'hu') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';
  const posts = BLOG_POSTS.filter((p) => (p.language || 'hu') === lang);

  mount.innerHTML = `
    <section class="relative pt-28 pb-14 bg-charcoal text-white">
      <div class="absolute inset-0 opacity-40"><img src="${esc(SITE_DATA.images.narrowHeroBg)}" alt="" class="w-full h-full object-cover"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/70 to-wine_orange_dark/35"></div>
      <div class="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-3">
        <span class="inline-flex px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[1.4px] bg-black/30 border border-wine_orange/50 text-champagne_light">${isEn ? 'Vineyard Journal' : 'Borászati napló'}</span>
        <h1 class="font-serif font-bold text-4xl sm:text-5xl text-white">Blog</h1>
      </div>
    </section>

    <section class="py-14 bg-linen">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${posts
          .map(
            (post) => `
          <article class="bg-white border border-parchment rounded-3xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow">
            ${post.image ? `<img src="${esc(post.image)}" alt="${esc(post.title)}" class="w-full h-52 object-cover" loading="lazy">` : ''}
            <div class="p-6 flex-1 flex flex-col justify-between gap-4">
              <div>
                <div class="text-xs font-bold text-wine_orange_dark mb-1">${esc(post.date)}</div>
                <h2 class="title text-xl mb-2">${esc(post.title)}</h2>
                <p class="basic-text text-sm">${esc(post.summary)}</p>
              </div>
              <a href="${esc(post.slug)}" class="btn-outline !px-5 !py-2 !text-xs w-fit">${isEn ? 'Read more' : 'Elolvasom'} &rarr;</a>
            </div>
          </article>`
          )
          .join('')}
      </div>
    </section>
  `;
}

export function renderBlogPost(lang = 'hu', slug = '') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    render404(lang);
    return;
  }

  const homeHref = isEn ? '/en' : '/';
  const blogHref = isEn ? '/en/blog' : '/blog';
  const shopHref = isEn ? '/en/wines' : '/borok';

  mount.innerHTML = `
    <section class="relative pt-28 pb-12 bg-charcoal text-white">
      <div class="absolute inset-0 opacity-35"><img src="${esc(SITE_DATA.images.narrowHeroBg)}" alt="" class="w-full h-full object-cover"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/70 to-wine_orange_dark/35"></div>
      <div class="relative z-10 max-w-[960px] mx-auto px-5 sm:px-8 space-y-4">
        <nav class="text-xs text-white/75 flex flex-wrap items-center gap-2">
          <a href="${esc(homeHref)}" class="hover:text-wine_orange">${isEn ? 'Home' : 'Kezdőlap'}</a>
          <span>/</span>
          <a href="${esc(blogHref)}" class="hover:text-wine_orange">Blog</a>
          <span>/</span>
          <span class="text-champagne_light">${esc(post.title)}</span>
        </nav>
        <div class="text-xs font-bold uppercase tracking-wider text-wine_orange">${esc(post.date)} · ${isEn ? 'Winery Blog' : 'Borászati blog'}</div>
        <h1 class="font-serif font-bold text-3xl sm:text-5xl text-white leading-tight">${esc(post.title)}</h1>
      </div>
    </section>

    <section class="py-12 sm:py-16 bg-linen">
      <div class="max-w-[960px] mx-auto px-5 sm:px-8 space-y-8">
        <div class="bg-white border border-parchment rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          ${post.image ? `<img src="${esc(post.image)}" alt="${esc(post.title)}" class="w-full max-h-[420px] object-cover rounded-2xl">` : ''}
          <p class="font-serif italic text-lg text-ink border-l-4 border-wine_orange pl-4">${esc(post.summary)}</p>
          <div class="prose prose-slate max-w-none prose-headings:font-serif prose-headings:text-ink">
            ${post.html}
          </div>
        </div>

        <div class="bg-gradient-to-r from-wine_orange to-wine_orange_dark text-white rounded-3xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
          <div>
            <div class="text-xs uppercase tracking-wider text-white/85 font-bold">${isEn ? 'Taste Badacsony at Home' : 'Kóstold meg Badacsonyt otthon!'}</div>
            <div class="font-serif text-xl sm:text-2xl font-bold mt-1">${isEn ? 'Explore our limited volcanic wines' : 'Fedezd fel limitált palackszámú borainkat'}</div>
          </div>
          <a href="${esc(shopHref)}" class="btn-primary !bg-charcoal hover:!bg-white hover:!text-charcoal shrink-0">${isEn ? 'Visit Wine Boutique' : 'Irány a Borbutik'}</a>
        </div>
      </div>
    </section>
  `;
}

export function renderContactPage(lang = 'hu') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';

  mount.innerHTML = `
    <section class="relative pt-28 pb-14 bg-charcoal text-white">
      <div class="absolute inset-0 opacity-40"><img src="${esc(SITE_DATA.images.narrowHeroBg)}" alt="" class="w-full h-full object-cover"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/70 to-wine_orange_dark/35"></div>
      <div class="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 space-y-3">
        <span class="inline-flex px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[1.4px] bg-black/30 border border-wine_orange/50 text-champagne_light">Badacsony · ${esc(SITE_DATA.brand.winemaker)}</span>
        <h1 class="font-serif font-bold text-4xl sm:text-5xl text-white">${isEn ? 'Contact Us' : 'Kapcsolat'}</h1>
      </div>
    </section>

    <section class="py-12 bg-linen">
      <div class="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div class="lg:col-span-5 bg-white border border-parchment rounded-3xl p-6 sm:p-8 space-y-4">
          <img src="${esc(SITE_DATA.images.contactPhoto)}" alt="${esc(SITE_DATA.brand.winemaker)}" class="w-28 h-28 rounded-full object-cover border-2 border-wine_orange">
          <h2 class="title text-2xl">${esc(SITE_DATA.brand.name)} — ${esc(SITE_DATA.brand.winemaker)}</h2>
          <p class="basic-text text-sm">${esc(SITE_DATA.contact.address)}</p>
          <div class="space-y-1 text-sm font-semibold text-ink">
            <div><a href="${esc(SITE_DATA.contact.phoneHref)}" class="hover:text-wine_orange_dark">${esc(SITE_DATA.contact.phoneDisplay)}</a></div>
            <div><a href="mailto:${esc(SITE_DATA.contact.emailPrimary)}" class="hover:text-wine_orange_dark">${esc(SITE_DATA.contact.emailPrimary)}</a></div>
          </div>
          <a href="${esc(SITE_DATA.contact.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn-outline !text-xs w-fit">${isEn ? 'Google Maps Directions' : 'Útvonaltervezés Google Térképpel'}</a>
        </div>
        <div class="lg:col-span-7 rounded-3xl overflow-hidden border border-parchment shadow-sm min-h-[340px] bg-white">
          <iframe title="Wine&Sofi Badacsony" src="${esc(SITE_DATA.contact.mapsEmbedUrl)}" class="w-full h-full min-h-[340px]" style="border:0;" loading="lazy"></iframe>
        </div>
      </div>
    </section>

    ${renderContactSectionHtml(lang)}
  `;
  bindContactForm(lang);
}

export function renderOrderSuccess(lang = 'hu') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';
  clearCart();
  trackEvent('purchase', { currency: 'HUF', source: 'stripe_return' });

  mount.innerHTML = `
    <section class="pt-36 pb-24 bg-linen">
      <div class="max-w-xl mx-auto px-5 text-center">
        <div class="bg-white border border-wine_orange rounded-3xl p-8 sm:p-10 shadow-md space-y-5">
          <div class="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center text-3xl">✓</div>
          <h1 class="title text-3xl sm:text-4xl">${isEn ? 'Thank you for your order!' : 'Köszönjük a rendelésed!'}</h1>
          <p class="basic-text">
            ${
              isEn
                ? 'Your payment has been confirmed. We will reach out shortly regarding shipping or personal pickup.'
                : 'A fizetésed sikeres volt! Hamarosan felvesszük veled a kapcsolatot a szállítás vagy a személyes átvétel részleteivel.'
            }
          </p>
          <div class="pt-2 flex flex-wrap justify-center gap-3">
            <a href="${esc(isEn ? '/en/wines' : '/borok')}" class="btn-orange">${isEn ? 'Back to Wine Boutique' : 'Vissza a Borbutikba'}</a>
            <a href="${esc(SITE_DATA.contact.phoneHref)}" class="btn-outline">${esc(SITE_DATA.contact.phoneDisplay)}</a>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function render404(lang = 'hu') {
  const mount = document.getElementById('app-mount');
  if (!mount) return;
  const isEn = lang === 'en';
  mount.innerHTML = `
    <section class="pt-36 pb-24 bg-linen text-center">
      <div class="max-w-lg mx-auto px-5 space-y-5">
        <span class="eyebrow-pill">404</span>
        <h1 class="title text-3xl sm:text-4xl">${isEn ? 'Page not found' : 'Az oldal nem található'}</h1>
        <p class="basic-text">${isEn ? 'The link may have moved or expired.' : 'A keresett oldal címe megváltozott vagy nem létezik.'}</p>
        <a href="${esc(isEn ? '/en' : '/')}" class="btn-primary">${isEn ? 'Back to Home' : 'Vissza a főoldalra'}</a>
      </div>
    </section>
  `;
}
