import { informationPaths } from "@/config/information-paths";

export const leadAnalyticsScript = `
  (() => {
    const contactPaths = new Set(${JSON.stringify(Object.values(informationPaths.contact))});
    // A consented tab entry is distinct from GA4's session landing page.
    const key = 'paintlab-tab-entry-v1';
    // Accept only the public slug format. Never forward arbitrary stored URLs,
    // percent-encoded strings, email addresses or long digit sequences.
    function publicPath(value) {
      return typeof value === 'string' && value.length <= 100 &&
        /^(?:[/][a-z0-9-]+)+$/.test(value) && !/[0-9]{6}/.test(value);
    }
    let entry;
    function remember(page) {
      if (!window.paintLabAnalyticsAllowed || !publicPath(page.pathname) || page.origin !== 'https://www.pinturatorrevieja.com') return;
      const now = Date.now();
      try {
        entry ??= JSON.parse(sessionStorage.getItem(key) || 'null');
      } catch { /* Memory only if storage is unavailable. */ }
      const valid = entry && publicPath(entry.path) && Number.isFinite(entry.at) &&
        now >= entry.at && now - entry.at < 1800000;
      entry = { path: valid ? entry.path : page.pathname, at: now };
      try { sessionStorage.setItem(key, JSON.stringify(entry)); } catch {}
      return entry.path;
    }
    window.addEventListener('paintlab:analytics-start', () => {
      const canonical = document.querySelector('link[rel=canonical]');
      if (canonical) remember(new URL(canonical.href));
    });
    window.addEventListener('paintlab:analytics-stop', () => {
      entry = undefined;
      try { sessionStorage.removeItem(key); } catch {}
    });
    // One listener covers links rendered on the server and after client navigation.
    function track(event) {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link || (event.type === 'auxclick' && event.button !== 1)) return;
      const target = new URL(link.href);
      const whatsapp = target.origin === 'https://wa.me' && target.pathname === '/34610960974';
      // Prevent automatic listeners from reading the outbound URL; native navigation still runs.
      if (whatsapp) event.stopImmediatePropagation();
      if (!window.paintLabAnalyticsAllowed || typeof window.gtag !== 'function') return;
      const main = document.querySelector('main[data-lead-type]');
      const canonical = document.querySelector('link[rel=canonical]');
      if (!main || !canonical) return;

      const page = new URL(canonical.href);
      if (page.origin !== 'https://www.pinturatorrevieja.com' || !publicPath(page.pathname)) return;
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
      if (whatsapp) {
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
        if (name && publicPath(target.pathname)) params.destination_path = target.pathname;
      }
      if (name) {
        params.consented_entry_path = remember(page);
        window.gtag('event', name, params);
      }
    }
    window.addEventListener('click', track, true);
    window.addEventListener('auxclick', track, true);
  })();
`;
