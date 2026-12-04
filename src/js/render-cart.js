import { SITE_DATA } from './data.js';
import { esc, showToast } from './dom-utils.js';
import {
  addToCart,
  clearCart,
  formatHuf,
  getCartSummary,
  setDeliveryMethod,
  startStripeCheckout,
  submitManualOrder,
  subscribeCart,
  updateCartQty
} from './cart.js';

let isOpen = false;

export function openCartDrawer() {
  isOpen = true;
  const drawer = document.getElementById('cartDrawerBackdrop');
  if (drawer) {
    drawer.classList.remove('hidden');
    drawer.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }
}

export function closeCartDrawer() {
  isOpen = false;
  const drawer = document.getElementById('cartDrawerBackdrop');
  if (drawer) {
    drawer.classList.add('hidden');
    drawer.classList.remove('flex');
    document.body.style.overflow = '';
  }
}

export function renderCartDrawer(lang = 'hu') {
  const mount = document.getElementById('cart-drawer-mount');
  if (!mount) return;
  const isEn = lang === 'en';

  mount.innerHTML = `
    <div id="cartDrawerBackdrop" class="hidden fixed inset-0 z-[105] bg-vine/60 backdrop-blur-sm justify-end">
      <aside class="bg-linen w-full max-w-lg h-full flex flex-col shadow-2xl border-l border-parchment overflow-hidden">
        <div class="px-6 py-5 bg-white border-b border-parchment flex items-center justify-between">
          <div>
            <div class="text-xs font-bold uppercase tracking-[1.4px] text-amber_wine_dark">${isEn ? 'Wine&Sofi Boutique' : 'Wine&Sofi Borbutik'}</div>
            <h2 class="title text-2xl">${isEn ? 'Your Cart & Checkout' : 'Kosár & Pénztár'}</h2>
          </div>
          <button id="cartCloseBtn" type="button" aria-label="Close" class="w-10 h-10 rounded-full bg-linen border border-parchment hover:border-champagne text-vine flex items-center justify-center text-xl cursor-pointer">&times;</button>
        </div>

        <div id="cartDynamicBody" class="flex-1 overflow-y-auto px-6 py-5 space-y-5"></div>
      </aside>
    </div>
  `;

  const backdrop = document.getElementById('cartDrawerBackdrop');
  document.getElementById('cartCloseBtn')?.addEventListener('click', closeCartDrawer);
  backdrop?.addEventListener('click', (e) => {
    if (e.target === backdrop) closeCartDrawer();
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-cart]')) {
      openCartDrawer();
    }
  });

  const paintBody = (summary) => {
    const container = document.getElementById('cartDynamicBody');
    if (!container) return;

    const bundleId = isEn ? 'tasting-trio-2026-en' : 'tasting-trio-2026';
    const giftWrapId = isEn ? '9596904472923' : '9596903227739';
    const hasGiftWrap = summary.items.some((i) => i.isGiftWrap || i.isBundle);

    if (summary.items.length === 0) {
      container.innerHTML = `
        <div class="bg-white border border-parchment rounded-3xl p-8 text-center space-y-4 my-6">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-champagne/15 text-amber_wine_dark flex items-center justify-center">
            <svg class="w-7 h-7" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>
          </div>
          <h3 class="title text-xl">${isEn ? 'Your cart is currently empty' : 'A kosarad jelenleg üres'}</h3>
          <p class="basic-text">${isEn ? 'Start with our 3-bottle Badacsony Tasting Trio including complimentary gift wrapping!' : 'Kezdj a legnépszerűbb 3 palackos Badacsonyi Kóstolócsomagunkkal, amelyhez a díszdoboz ajándék!'}</p>
          <button type="button" data-quick-bundle class="btn-primary w-full">
            ${isEn ? 'Add Tasting Trio (17,700 HUF)' : 'Kóstolócsomag kosárba (17 700 Ft)'}
          </button>
        </div>
      `;
      container.querySelector('[data-quick-bundle]')?.addEventListener('click', () => {
        addToCart(bundleId, lang, 1);
      });
      return;
    }

    const pickupOptions = SITE_DATA.commerce.pickupLocations[lang];
    const isCourier = summary.deliveryMethod === 'courier';

    const giftProgressHtml =
      summary.missingForGiftWrap > 0
        ? `<div class="bg-white border border-champagne/40 rounded-2xl p-3.5 text-xs text-slate_copy">
             ${
               isEn
                 ? `Add <strong class="text-vine">${summary.missingForGiftWrap}</strong> more bottle(s) of wine to unlock <strong class="text-amber_wine_dark">free gift wrapping</strong>!`
                 : `Még <strong class="text-vine">${summary.missingForGiftWrap}</strong> palack bor, és a <strong class="text-amber_wine_dark">díszcsomagolást ingyen</strong> adjuk hozzá!`
             }
           </div>`
        : !hasGiftWrap
        ? `<div class="bg-champagne_light/40 border border-champagne rounded-2xl p-3.5 flex items-center justify-between gap-3 text-xs">
             <span class="font-semibold text-vine">${isEn ? 'Unlocked: Free luxury gift wrapping!' : 'Elérve: Ajándék díszcsomagolás (0 Ft)!'}</span>
             <button type="button" data-add-giftwrap class="px-3 py-1.5 rounded-full bg-vine text-white font-semibold cursor-pointer shrink-0">${isEn ? '+ Add free' : '+ Hozzáadom'}</button>
           </div>`
        : `<div class="bg-vine_green/10 border border-vine_green/30 rounded-2xl p-3 text-xs font-semibold text-vine_green">
             ✓ ${isEn ? 'Complimentary gift wrapping included!' : 'Ajándék díszcsomagolás aktiválva!'}
           </div>`;

    container.innerHTML = `
      ${giftProgressHtml}

      <div class="space-y-3">
        ${summary.items
          .map(
            (item) => `
          <div class="bg-white border border-parchment rounded-2xl p-4 flex items-center gap-3.5">
            <img src="${esc(item.image)}" alt="${esc(item.title)}" class="w-16 h-16 object-contain rounded-xl bg-linen p-1 shrink-0">
            <div class="flex-1 min-w-0">
              <div class="font-serif font-bold text-vine text-sm truncate">${esc(item.title)}</div>
              <div class="text-xs text-slate_copy mt-0.5">${formatHuf(item.price, lang)} / ${isEn ? 'pc' : 'db'}</div>
              <div class="flex items-center gap-2 mt-2">
                <button type="button" data-qty-dec="${esc(item.id)}" class="w-7 h-7 rounded-full border border-parchment hover:border-champagne text-vine font-bold cursor-pointer">-</button>
                <span class="text-xs font-bold text-vine min-w-[20px] text-center">${item.qty}</span>
                <button type="button" data-qty-inc="${esc(item.id)}" class="w-7 h-7 rounded-full border border-parchment hover:border-champagne text-vine font-bold cursor-pointer">+</button>
              </div>
            </div>
            <div class="text-right shrink-0">
              <div class="font-bold text-sm text-vine">${formatHuf(item.lineTotal, lang)}</div>
              <button type="button" data-qty-remove="${esc(item.id)}" class="text-[11px] text-slate_copy hover:text-fiora_red underline mt-1 cursor-pointer">${isEn ? 'Remove' : 'Törlés'}</button>
            </div>
          </div>`
          )
          .join('')}
      </div>

      <div class="bg-white border border-parchment rounded-2xl p-4 space-y-3">
        <div class="text-xs font-bold uppercase tracking-[1.2px] text-vine">${isEn ? 'Delivery or Pickup' : 'Átvétel / Szállítás módja'}</div>
        <select id="cartDeliverySelect" class="w-full h-11 text-sm bg-linen border border-parchment rounded-xl px-3 text-vine focus:outline-none focus:border-amber_wine">
          <option value="courier" ${isCourier ? 'selected' : ''}>
            ${
              isEn
                ? `Nationwide Courier (${summary.subtotal >= SITE_DATA.commerce.freeShippingMinHuf ? 'Free over 35,000 HUF' : formatHuf(SITE_DATA.commerce.courierFeeHuf, lang)})`
                : `Országos futárszolgálat (${summary.subtotal >= SITE_DATA.commerce.freeShippingMinHuf ? 'Ingyenes 35 000 Ft felett!' : formatHuf(SITE_DATA.commerce.courierFeeHuf, lang)})`
            }
          </option>
          ${pickupOptions
            .map(
              (opt) =>
                `<option value="${esc(opt.id)}" ${summary.deliveryMethod === opt.id ? 'selected' : ''}>${esc(opt.label)}</option>`
            )
            .join('')}
        </select>

        <div class="pt-2 border-t border-parchment space-y-1.5 text-sm">
          <div class="flex justify-between text-slate_copy">
            <span>${isEn ? 'Subtotal' : 'Részösszeg'}</span>
            <span>${formatHuf(summary.subtotal, lang)}</span>
          </div>
          <div class="flex justify-between text-slate_copy">
            <span>${isEn ? 'Shipping' : 'Szállítás'}</span>
            <span>${formatHuf(summary.shippingFee, lang)}</span>
          </div>
          <div class="flex justify-between text-base font-bold text-vine pt-1.5 border-t border-parchment">
            <span>${isEn ? 'Total' : 'Végösszeg'}</span>
            <span>${formatHuf(summary.total, lang)}</span>
          </div>
        </div>
      </div>

      <form id="cartCheckoutForm" class="bg-white border border-parchment rounded-2xl p-4 space-y-3">
        <div class="text-xs font-bold uppercase tracking-[1.2px] text-vine">${isEn ? 'Customer Details' : 'Megrendelői adatok'}</div>
        <input type="text" name="name" required placeholder="${isEn ? 'Full Name *' : 'Teljes név *'}" class="w-full h-11 text-sm bg-linen border border-parchment rounded-xl px-3.5 text-vine focus:outline-none focus:border-amber_wine">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input type="email" name="email" required placeholder="${isEn ? 'Email *' : 'E-mail cím *'}" class="w-full h-11 text-sm bg-linen border border-parchment rounded-xl px-3.5 text-vine focus:outline-none focus:border-amber_wine">
          <input type="tel" name="phone" required placeholder="${isEn ? 'Phone (+36...) *' : 'Telefonszám (+36...) *'}" class="w-full h-11 text-sm bg-linen border border-parchment rounded-xl px-3.5 text-vine focus:outline-none focus:border-amber_wine">
        </div>
        ${
          isCourier
            ? `<input type="text" name="address" required placeholder="${isEn ? 'Shipping Address (ZIP, City, Street) *' : 'Szállítási cím (Irsz., Város, Utca, hsz.) *'}" class="w-full h-11 text-sm bg-linen border border-parchment rounded-xl px-3.5 text-vine focus:outline-none focus:border-amber_wine">`
            : ''
        }
        <input type="text" name="company" placeholder="${isEn ? 'Company Name / VAT ID (optional)' : 'Cégnév / Adószám (ÁFÁ-s számlához, opcionális)'}" class="w-full h-11 text-sm bg-linen border border-parchment rounded-xl px-3.5 text-vine focus:outline-none focus:border-amber_wine">
        <textarea name="notes" rows="2" placeholder="${isEn ? 'Note (pickup timing, gift message...)' : 'Megjegyzés (pl. átvétel időpontja, ajándékkártya szöveg...)'}" class="w-full text-sm bg-linen border border-parchment rounded-xl p-3 text-vine focus:outline-none focus:border-amber_wine"></textarea>

        <div id="checkoutFeedback" class="hidden rounded-xl p-3 text-xs leading-relaxed"></div>

        <div class="space-y-2.5 pt-2">
          <button type="submit" data-pay-method="stripe" class="btn-primary w-full justify-center">
            <svg class="w-4 h-4 text-champagne" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            <span>${isEn ? 'Pay by Card · Apple / Google Pay' : 'Online bankkártya · Apple / Google Pay'}</span>
          </button>
          <button type="button" id="manualOrderBtn" class="btn-outline w-full justify-center">
            ${isEn ? 'Order via Bank Transfer / Cash Pickup (0 HUF fee)' : 'Rendelés előreutalással / átvételkor (0 Ft felár)'}
          </button>
        </div>
      </form>
    `;

    container.querySelectorAll('[data-qty-dec]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-qty-dec'), -1, lang))
    );
    container.querySelectorAll('[data-qty-inc]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-qty-inc'), 1, lang))
    );
    container.querySelectorAll('[data-qty-remove]').forEach((btn) =>
      btn.addEventListener('click', () => updateCartQty(btn.getAttribute('data-qty-remove'), -999, lang))
    );
    container.querySelector('[data-add-giftwrap]')?.addEventListener('click', () => {
      addToCart(giftWrapId, lang, 1);
    });
    document.getElementById('cartDeliverySelect')?.addEventListener('change', (e) => {
      setDeliveryMethod(e.target.value);
    });

    const form = document.getElementById('cartCheckoutForm');
    const feedback = document.getElementById('checkoutFeedback');
    const readCustomer = () => {
      const fd = new FormData(form);
      return {
        name: String(fd.get('name') || '').trim(),
        email: String(fd.get('email') || '').trim(),
        phone: String(fd.get('phone') || '').trim(),
        address: String(fd.get('address') || '').trim(),
        company: String(fd.get('company') || '').trim(),
        notes: String(fd.get('notes') || '').trim()
      };
    };

    const showFeedback = (msg, ok = false) => {
      feedback.textContent = msg;
      feedback.className = ok
        ? 'rounded-xl p-3 text-xs leading-relaxed bg-vine_green/15 text-vine_green border border-vine_green/30 font-semibold'
        : 'rounded-xl p-3 text-xs leading-relaxed bg-champagne/15 text-vine border border-champagne font-medium';
      feedback.classList.remove('hidden');
    };

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const customer = readCustomer();
      showFeedback(isEn ? 'Creating secure Stripe checkout session...' : 'Biztonságos bankkártyás fizetés előkészítése...', true);
      const res = await startStripeCheckout(customer, lang);
      if (res.ok && res.url) {
        window.location.href = res.url;
      } else {
        showFeedback(res.error, false);
      }
    });

    document.getElementById('manualOrderBtn')?.addEventListener('click', async () => {
      if (!form.reportValidity()) return;
      const customer = readCustomer();
      showFeedback(isEn ? 'Submitting order...' : 'Rendelés elküldése...', true);
      const res = await submitManualOrder(customer, lang);
      if (res.ok) {
        clearCart();
        closeCartDrawer();
        showToast(
          isEn
            ? 'Thank you! Your order has been sent. We will confirm shortly.'
            : 'Köszönjük! Megrendelésed megérkezett, hamarosan jelentkezünk a részletekkel.'
        );
      } else {
        showFeedback(res.error, false);
      }
    });
  };

  paintBody(getCartSummary(lang));
  subscribeCart(paintBody);
}
