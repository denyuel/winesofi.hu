import { SITE_DATA } from './data.js';
import { trackEvent } from './analytics.js';

const STORAGE_KEY = 'winesofi_cart_v2';
const listeners = new Set();

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: [], deliveryMethod: 'courier' };
    const parsed = JSON.parse(raw);
    return {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      deliveryMethod: parsed.deliveryMethod || 'courier'
    };
  } catch {
    return { items: [], deliveryMethod: 'courier' };
  }
}

let state = loadCart();

function saveAndNotify() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((fn) => fn(getCartSummary(document.documentElement.lang === 'en' ? 'en' : 'hu')));
}

export function subscribeCart(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function formatHuf(amount, lang = 'hu') {
  if (amount === 0) return lang === 'en' ? 'Free' : 'Ingyenes';
  const formatted = Number(amount).toLocaleString('hu-HU');
  return lang === 'en' ? `${formatted} HUF` : `${formatted} Ft`;
}

export function findProduct(productId, lang = 'hu') {
  const list = SITE_DATA.products[lang] || SITE_DATA.products.hu;
  return (
    list.find((p) => p.id === productId || p.handle === productId) ||
    SITE_DATA.products.hu.find((p) => p.id === productId || p.handle === productId) ||
    SITE_DATA.products.en.find((p) => p.id === productId || p.handle === productId)
  );
}

export function getCartSummary(lang = 'hu') {
  const resolvedItems = [];
  let subtotal = 0;
  let totalCount = 0;
  let wineBottles = 0;

  for (const entry of state.items) {
    const product = findProduct(entry.id, lang);
    if (!product || product.outOfStock) continue;
    const qty = Math.max(1, Number(entry.qty) || 1);
    resolvedItems.push({ ...product, qty, lineTotal: product.price * qty });
    subtotal += product.price * qty;
    totalCount += qty;
    wineBottles += (product.wineBottlesIncluded || 0) * qty;
  }

  const giftWrapEligible = wineBottles >= SITE_DATA.commerce.freeGiftWrapMinWines;
  const isPickup = String(state.deliveryMethod).startsWith('pickup_');
  const shippingFee =
    resolvedItems.length === 0 || isPickup || subtotal >= SITE_DATA.commerce.freeShippingMinHuf
      ? 0
      : SITE_DATA.commerce.courierFeeHuf;

  return {
    items: resolvedItems,
    totalCount,
    wineBottles,
    giftWrapEligible,
    missingForGiftWrap: Math.max(0, SITE_DATA.commerce.freeGiftWrapMinWines - wineBottles),
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    deliveryMethod: state.deliveryMethod
  };
}

export function addToCart(productId, lang = 'hu', qty = 1) {
  const product = findProduct(productId, lang);
  if (!product || product.outOfStock) return { ok: false };

  const summary = getCartSummary(lang);

  if (product.isGiftWrap && summary.wineBottles < SITE_DATA.commerce.freeGiftWrapMinWines) {
    return {
      ok: false,
      reason: 'NEEDS_3_WINES',
      message:
        lang === 'en'
          ? 'Complimentary gift wrapping requires at least 3 bottles of wine in your cart.'
          : 'Az ajándék díszcsomagolás legalább 3 palack bor választása esetén adható hozzá.'
    };
  }

  if (product.requiresWineInCart && summary.wineBottles < 1) {
    return {
      ok: false,
      reason: 'NEEDS_WINE',
      message:
        lang === 'en'
          ? 'Please add at least 1 bottle of wine before adding the Gift Package.'
          : 'Az Ajándékcsomag bor nélkül nem rendelhető — kérlek, válassz előbb legalább 1 bort!'
    };
  }

  const existing = state.items.find((i) => i.id === product.id);
  if (existing) {
    existing.qty += qty;
  } else {
    state.items.push({ id: product.id, qty });
  }

  saveAndNotify();
  trackEvent('add_to_cart', {
    currency: 'HUF',
    value: product.price * qty,
    items: [{ item_id: product.id, item_name: product.title, price: product.price, quantity: qty }]
  });

  return { ok: true, product };
}

export function updateCartQty(productId, delta, lang = 'hu') {
  const idx = state.items.findIndex((i) => i.id === productId);
  if (idx === -1) return;

  state.items[idx].qty += delta;
  if (state.items[idx].qty <= 0) {
    state.items.splice(idx, 1);
  }

  // Re-validate dependent items (gift wrap if < 3 wines, gift package if 0 wines)
  const nextSummary = getCartSummary(lang);
  state.items = state.items.filter((entry) => {
    const p = findProduct(entry.id, lang);
    if (!p) return false;
    if (p.isGiftWrap && nextSummary.wineBottles < SITE_DATA.commerce.freeGiftWrapMinWines) return false;
    if (p.requiresWineInCart && nextSummary.wineBottles < 1) return false;
    return true;
  });

  saveAndNotify();
}

export function setDeliveryMethod(method) {
  state.deliveryMethod = method;
  saveAndNotify();
}

export function clearCart() {
  state = { items: [], deliveryMethod: state.deliveryMethod };
  saveAndNotify();
}

export async function startStripeCheckout(customer, lang = 'hu') {
  const summary = getCartSummary(lang);
  if (summary.items.length === 0) {
    return { ok: false, error: lang === 'en' ? 'Cart is empty.' : 'A kosár üres.' };
  }

  trackEvent('begin_checkout', {
    currency: 'HUF',
    value: summary.total,
    num_items: summary.totalCount
  });

  try {
    const res = await fetch('/api/create-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        items: summary.items.map((i) => ({ id: i.id, qty: i.qty })),
        deliveryMethod: summary.deliveryMethod,
        customer,
        lang
      })
    });
    const data = await res.json();
    if (!res.ok || !data.url) {
      return {
        ok: false,
        code: data.code || 'CHECKOUT_ERROR',
        error: data.error || 'Checkout error'
      };
    }
    return { ok: true, url: data.url };
  } catch {
    return {
      ok: false,
      code: 'LOCAL_DEV_NO_CF',
      error:
        lang === 'en'
          ? 'Stripe server endpoint (/api/create-checkout) runs on Cloudflare Pages. Use Bank Transfer / Pickup in local dev, or deploy to Cloudflare Pages preview with STRIPE_SECRET_KEY.'
          : 'A Stripe szerver végpont (/api/create-checkout) a Cloudflare Pages előnézeti/éles szerverén fut. Lokális dev módban használd az Átutalásos / Személyes átvételes megrendelést, vagy teszteld Cloudflare Pages preview linken!'
    };
  }
}

export async function submitManualOrder(customer, lang = 'hu') {
  const summary = getCartSummary(lang);
  if (summary.items.length === 0) {
    return { ok: false, error: lang === 'en' ? 'Cart is empty.' : 'A kosár üres.' };
  }

  const lines = summary.items
    .map((i) => `- ${i.qty} × ${i.title} (${formatHuf(i.lineTotal, lang)})`)
    .join('\n');

  const deliveryLabel =
    summary.deliveryMethod === 'courier'
      ? lang === 'en'
        ? `Courier shipping (${formatHuf(summary.shippingFee, lang)}): ${customer.address || '-'}`
        : `Futárszolgálat (${formatHuf(summary.shippingFee, lang)}): ${customer.address || '-'}`
      : SITE_DATA.commerce.pickupLocations[lang].find((l) => l.id === summary.deliveryMethod)?.label ||
        summary.deliveryMethod;

  const formattedMessage = [
    lang === 'en' ? '=== ONLINE WINE ORDER (TRANSFER / PICKUP) ===' : '=== ONLINE BORRENDELÉS (ÁTUTALÁS / ÁTVÉTEL) ===',
    '',
    lines,
    '',
    `${lang === 'en' ? 'Subtotal' : 'Részösszeg'}: ${formatHuf(summary.subtotal, lang)}`,
    `${lang === 'en' ? 'Delivery' : 'Átvétel / Szállítás'}: ${deliveryLabel}`,
    `${lang === 'en' ? 'Total' : 'Végösszeg'}: ${formatHuf(summary.total, lang)}`,
    customer.company ? `${lang === 'en' ? 'Company / VAT' : 'Cégnév / Adószám'}: ${customer.company}` : '',
    customer.notes ? `${lang === 'en' ? 'Note' : 'Megjegyzés'}: ${customer.notes}` : ''
  ]
    .filter(Boolean)
    .join('\n');

  const res = await fetch(`https://submit-form.com/${SITE_DATA.contact.formsparkId}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      name: customer.name,
      email: customer.email,
      tel: customer.phone,
      order_total_huf: summary.total,
      delivery_method: deliveryLabel,
      message: formattedMessage
    })
  });

  if (!res.ok) {
    return {
      ok: false,
      error: lang === 'en' ? 'Failed to submit order. Please call us directly!' : 'Nem sikerült elküldeni a rendelést, kérjük hívj minket telefonon!'
    };
  }

  trackEvent('generate_lead', {
    currency: 'HUF',
    value: summary.total,
    order_type: 'manual_transfer_or_pickup'
  });

  return { ok: true, total: summary.total };
}
