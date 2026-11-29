import { informationPaths } from "@/config/information-paths";

export const leadAnalyticsScript = `
  (() => {
    const contactPaths = new Set(${JSON.stringify(Object.values(informationPaths.contact))});
    // One listener covers links rendered on the server and after client navigation.
    document.addEventListener('click', (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      const main = document.querySelector('main[data-lead-type]');
      const canonical = document.querySelector('link[rel=canonical]');
      if (!link || !main || !canonical || typeof window.gtag !== 'function') return;

      const page = new URL(canonical.href);
      if (page.origin !== 'https://www.pinturatorrevieja.com') return;
      const target = new URL(link.href);
      const type = main.dataset.leadType;
      const params = {
        page_language: document.documentElement.lang.split('-')[0],
        source_page_path: page.pathname,
        page_type: type,
        service_category: main.dataset.leadService || 'general',
        target_city: main.dataset.leadCity || 'torrevieja',
        cta_position: link.dataset.leadPosition || (link.closest('footer') ? 'footer' :
          link.closest('header') ? 'header' : link.closest('nav') ? 'navigation' : 'content'),
        page_location: page.origin + page.pathname,
      };
      if (main.dataset.leadProject) params.project_id = main.dataset.leadProject;

      let name;
      if (target.origin === 'https://wa.me' && target.pathname === '/34610960974') {
        name = 'whatsapp_click';
      } else if (target.protocol === 'tel:') {
        name = 'phone_click';
      } else if (target.origin === location.origin) {
        if (contactPaths.has(target.pathname) && target.pathname !== page.pathname) {
          name = 'contact_click';
        } else if (type === 'project' || type === 'portfolio') {
          const paths = (main.dataset.leadServicePaths || '').split(' ');
          if (paths.includes(target.pathname)) name = 'portfolio_service_click';
        }
        if (name) params.destination_path = target.pathname;
      }
      if (name) window.gtag('event', name, params);
    }, true);
  })();
`;
