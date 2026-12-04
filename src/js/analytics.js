import * as CookieConsent from 'vanilla-cookieconsent';
import { SITE_DATA } from './data.js';

let analyticsLoaded = false;

function loadGoogleAndPixel() {
  if (analyticsLoaded) return;
  analyticsLoaded = true;

  const { ga4Id, gtmId, metaPixelId } = SITE_DATA.analytics;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());

  if (ga4Id) {
    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`;
    document.head.appendChild(gaScript);
    window.gtag('config', ga4Id);
  }

  if (gtmId) {
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    const gtmScript = document.createElement('script');
    gtmScript.async = true;
    gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${gtmId}`;
    document.head.appendChild(gtmScript);
  }

  if (metaPixelId) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

export function trackEvent(eventName, params = {}) {
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName, ...params });

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }

    if (typeof window.fbq === 'function') {
      const fbMap = {
        view_item: 'ViewContent',
        add_to_cart: 'AddToCart',
        begin_checkout: 'InitiateCheckout',
        generate_lead: 'Lead',
        purchase: 'Purchase'
      };
      const fbEvent = fbMap[eventName];
      if (fbEvent) {
        window.fbq('track', fbEvent, params);
      }
    }
  } catch {
    // Analytics must never break user flows
  }
}

export function openCookiePreferences() {
  if (typeof CookieConsent.showPreferences === 'function') {
    CookieConsent.showPreferences();
  }
}

export function initAnalyticsAndConsent(lang = 'hu') {
  CookieConsent.run({
    guiOptions: {
      consentModal: {
        position: 'bottom left',
        equalWeightButtons: false
      }
    },
    categories: {
      necessary: {
        enabled: true,
        readOnly: true
      },
      analytics: {}
    },
    onFirstAction: ({ cookie }) => {
      if (cookie?.categories?.includes('analytics')) {
        loadGoogleAndPixel();
      }
    },
    onConsent: ({ cookie }) => {
      if (cookie?.categories?.includes('analytics')) {
        loadGoogleAndPixel();
      }
    },
    onChange: ({ cookie }) => {
      if (cookie?.categories?.includes('analytics')) {
        loadGoogleAndPixel();
      }
    },
    language: {
      default: lang === 'en' ? 'en' : 'hu',
      translations: {
        hu: {
          consentModal: {
            title: 'Adatvédelem & Sütik',
            description: 'A weboldal a kosár működéséhez szükséges, valamint hozzájárulásoddal analitikai sütiket használ.',
            acceptAllBtn: 'Rendben, elfogadom',
            acceptNecessaryBtn: 'Csak szükségesek',
            showPreferencesBtn: 'Beállítások',
            footer: '<a href="/winesofi_adatvedelmi.pdf" target="_blank" rel="noopener">Adatkezelési tájékoztató</a>'
          },
          preferencesModal: {
            title: 'Sütibeállítások',
            acceptAllBtn: 'Mindet elfogadom',
            acceptNecessaryBtn: 'Mindet elutasítom',
            savePreferencesBtn: 'Mentés',
            closeIconLabel: 'Bezárás',
            sections: [
              {
                title: 'Működéshez szükséges sütik',
                description: 'A kosár és a 18+ korhatár-ellenőrzés megjegyzéséhez elengedhetetlenek.',
                linkedCategory: 'necessary'
              },
              {
                title: 'Analitika és hirdetésmérés',
                description: 'Google Analytics és Meta Pixel mérés a felhasználói élmény és ajánlatok javításához.',
                linkedCategory: 'analytics'
              }
            ]
          }
        },
        en: {
          consentModal: {
            title: 'Privacy & Cookies',
            description: 'This site uses essential cookies for cart operation and, with your consent, analytics cookies.',
            acceptAllBtn: 'Accept All',
            acceptNecessaryBtn: 'Essential Only',
            showPreferencesBtn: 'Preferences',
            footer: '<a href="/winesofi_privacy_policy.pdf" target="_blank" rel="noopener">Privacy Policy</a>'
          },
          preferencesModal: {
            title: 'Cookie Settings',
            acceptAllBtn: 'Accept All',
            acceptNecessaryBtn: 'Reject All',
            savePreferencesBtn: 'Save Settings',
            closeIconLabel: 'Close',
            sections: [
              {
                title: 'Essential Cookies',
                description: 'Required for the shopping cart and age verification memory.',
                linkedCategory: 'necessary'
              },
              {
                title: 'Analytics & Marketing',
                description: 'Google Analytics and Meta Pixel measurement to improve our offerings.',
                linkedCategory: 'analytics'
              }
            ]
          }
        }
      }
    }
  });
}
