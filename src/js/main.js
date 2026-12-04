import '../css/main.css';
import { initAnalyticsAndConsent } from './analytics.js';
import { initRevealObserver } from './dom-utils.js';
import { renderCartDrawer } from './render-cart.js';
import { renderAgeModal, renderFloatingCta, renderFooter, renderHeader } from './render-shell.js';
import {
  render404,
  renderBlogList,
  renderBlogPost,
  renderContactPage,
  renderContentPage,
  renderHome,
  renderOrderSuccess,
  renderShop
} from './render-pages.js';

function boot() {
  const { pageType = 'home', lang = 'hu', route = '/', slug = '' } = document.body.dataset;

  renderHeader(lang, route);

  switch (pageType) {
    case 'home':
      renderHome(lang);
      break;
    case 'shop':
      renderShop(lang);
      break;
    case 'content-page':
      renderContentPage(lang, slug);
      break;
    case 'blog':
      renderBlogList(lang);
      break;
    case 'post':
      renderBlogPost(lang, slug);
      break;
    case 'contact':
      renderContactPage(lang);
      break;
    case 'order-success':
      renderOrderSuccess(lang);
      break;
    default:
      render404(lang);
      break;
  }

  renderFooter(lang);
  renderCartDrawer(lang);
  renderAgeModal(lang);
  renderFloatingCta(lang);

  initAnalyticsAndConsent(lang);
  initRevealObserver();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
