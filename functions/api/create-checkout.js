// Cloudflare Pages Function: POST /api/create-checkout
// Requires STRIPE_SECRET_KEY in Cloudflare Pages Environment Variables (sk_test_... for preview)

const CANONICAL_CATALOG = {
  'tasting-trio-2026': { title: 'Badacsonyi Kóstolócsomag (3 bor + Díszdoboz)', priceHuf: 17700, wineBottles: 3 },
  'tasting-trio-2026-en': { title: 'Badacsony Tasting Trio (3 Wines + Gift Box)', priceHuf: 17700, wineBottles: 3 },
  '9596921872731': { title: 'Fiora 2023 (Badacsonyi Furmint)', priceHuf: 5900, wineBottles: 1 },
  '9596923150683': { title: 'Furmint 2023 (Badacsony)', priceHuf: 5900, wineBottles: 1 },
  '9365696282971': { title: 'Lunara 2022 (Olaszrizling)', priceHuf: 4900, wineBottles: 1 },
  '9457752342875': { title: 'Welschriesling 2022 (Lunara)', priceHuf: 4900, wineBottles: 1 },
  '9365699559771': { title: 'Lunessa 2022 (Olaszrizling Hordóválogatás)', priceHuf: 6900, wineBottles: 1 },
  '9457751228763': { title: 'Welschriesling Barrel Selection 2022 (Lunessa)', priceHuf: 6900, wineBottles: 1 },
  '9596891332955': { title: 'Dr. Laposa József – Badacsony (Könyv)', priceHuf: 8900, wineBottles: 0 },
  '9596896641371': { title: 'Dr. József Laposa – Badacsony (Book)', priceHuf: 8900, wineBottles: 0 },
  '9596915122523': { title: 'Ajándékcsomag (2 pohár + díszek)', priceHuf: 8000, wineBottles: 0, requiresWine: true },
  '9596914598235': { title: 'Gift Package (2 glasses + decor)', priceHuf: 8000, wineBottles: 0, requiresWine: true },
  '9596903227739': { title: 'Prémium Díszcsomagolás (Ajándék)', priceHuf: 0, wineBottles: 0, isGiftWrap: true },
  '9596904472923': { title: 'Luxury Gift Wrapping (Free)', priceHuf: 0, wineBottles: 0, isGiftWrap: true },
  '9514694607195': { title: 'Wine&Sofi borospohár (1 db)', priceHuf: 1900, wineBottles: 0 },
  '9596878389595': { title: 'Wine&Sofi Wine Glass (1 pc)', priceHuf: 1900, wineBottles: 0 },
  '9514696540507': { title: 'Wine&Sofi borospohár (6 db)', priceHuf: 9900, wineBottles: 0 },
  '9596881437019': { title: 'Wine&Sofi Wine Glass Set (6 pc)', priceHuf: 9900, wineBottles: 0 }
};

const COURIER_FEE_HUF = 1990;
const FREE_SHIPPING_MIN_HUF = 35000;

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json' }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!env.STRIPE_SECRET_KEY) {
    return jsonResponse(
      {
        code: 'STRIPE_NOT_CONFIGURED',
        error: 'Online bankkártyás fizetés még teszt módban van (STRIPE_SECRET_KEY nincs beállítva a Cloudflare Pages környezetben).'
      },
      503
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'Invalid JSON payload' }, 400);
  }

  const { items = [], deliveryMethod = 'courier', customer = {}, lang = 'hu' } = body;
  if (!Array.isArray(items) || items.length === 0) {
    return jsonResponse({ error: 'Cart is empty' }, 400);
  }

  let subtotalHuf = 0;
  let totalWineBottles = 0;
  const validatedItems = [];

  for (const item of items) {
    const product = CANONICAL_CATALOG[String(item.id)];
    const qty = Math.max(1, Math.min(200, Number(item.qty) || 1));
    if (!product) {
      return jsonResponse({ error: `Unknown product: ${item.id}` }, 400);
    }
    totalWineBottles += product.wineBottles * qty;
    subtotalHuf += product.priceHuf * qty;
    validatedItems.push({ ...product, qty });
  }

  for (const item of validatedItems) {
    if (item.requiresWine && totalWineBottles < 1) {
      return jsonResponse({ error: 'Gift package requires at least 1 bottle of wine' }, 400);
    }
    if (item.isGiftWrap && totalWineBottles < 3) {
      return jsonResponse({ error: 'Free gift wrapping requires at least 3 bottles of wine' }, 400);
    }
  }

  const lineItems = validatedItems.map((item) => ({
    name: item.title,
    unitAmount: item.priceHuf * 100, // Stripe requires 2-decimal integer scaling for HUF
    qty: item.qty
  }));

  const isPickup = String(deliveryMethod).startsWith('pickup_');
  const shippingFeeHuf = isPickup || subtotalHuf >= FREE_SHIPPING_MIN_HUF ? 0 : COURIER_FEE_HUF;

  if (shippingFeeHuf > 0) {
    lineItems.push({
      name: lang === 'en' ? 'Courier delivery (Hungary)' : 'Futárszolgálat (Magyarország)',
      unitAmount: shippingFeeHuf * 100,
      qty: 1
    });
  }

  const origin = new URL(request.url).origin;
  const successUrl =
    lang === 'en'
      ? `${origin}/en/order-success?session_id={CHECKOUT_SESSION_ID}`
      : `${origin}/rendeles-sikeres?session_id={CHECKOUT_SESSION_ID}`;
  const cancelUrl = lang === 'en' ? `${origin}/en/wines` : `${origin}/borok`;

  const params = new URLSearchParams();
  params.append('mode', 'payment');
  params.append('success_url', successUrl);
  params.append('cancel_url', cancelUrl);
  params.append('locale', lang === 'en' ? 'en' : 'hu');
  params.append('phone_number_collection[enabled]', 'true');

  if (!isPickup) {
    params.append('shipping_address_collection[allowed_countries][0]', 'HU');
  }
  if (customer.email) {
    params.append('customer_email', String(customer.email));
  }

  params.append('metadata[customer_name]', String(customer.name || '').slice(0, 200));
  params.append('metadata[customer_phone]', String(customer.phone || '').slice(0, 100));
  params.append('metadata[delivery_method]', String(deliveryMethod).slice(0, 100));
  params.append('metadata[shipping_address]', String(customer.address || '').slice(0, 300));
  params.append('metadata[company_tax_id]', String(customer.company || '').slice(0, 200));
  params.append('metadata[notes]', String(customer.notes || '').slice(0, 400));

  lineItems.forEach((li, idx) => {
    params.append(`line_items[${idx}][price_data][currency]`, 'huf');
    params.append(`line_items[${idx}][price_data][product_data][name]`, li.name);
    params.append(`line_items[${idx}][price_data][unit_amount]`, String(li.unitAmount));
    params.append(`line_items[${idx}][quantity]`, String(li.qty));
  });

  const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: params.toString()
  });

  const stripeData = await stripeRes.json();
  if (!stripeRes.ok) {
    return jsonResponse(
      { error: stripeData?.error?.message || 'Stripe Checkout creation failed' },
      502
    );
  }

  return jsonResponse({ url: stripeData.url, sessionId: stripeData.id });
}
