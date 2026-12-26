import { informationPaths } from "@/config/information-paths";

export const leadAnalyticsScript = `
  (() => {
    const contactPaths = new Set(${JSON.stringify(Object.values(informationPaths.contact))});
    const storageKey = 'paintlab-tab-entry-v1';
    const origin = 'https://www.pinturatorrevieja.com';
    let session;
    function currentPath() {
      const canonical = document.querySelector('link[rel=canonical]');
      // Only trust the canonical of the current route, never the incoming query or fragment.
      return canonical?.getAttribute('href') === origin + location.pathname ? location.pathname : null;
    }

    function remember(active, path) {
      if (active !== session || !window.paintLabAnalyticsAllowed || !active.paths.has(path)) return;
      const now = Date.now();
      let previous = active.entry;
      if (!previous && !window.opener) {
        try {
          previous = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
        } catch { /* Invalid or unavailable storage starts a new entry. */ }
      }
      const valid = previous && active.paths.has(previous.path) &&
        Number.isSafeInteger(previous.at) && previous.at <= now && now - previous.at < 1800000;
      const entry = { path: valid ? previous.path : path, at: now };
      active.entry = entry;
      try { sessionStorage.setItem(storageKey, JSON.stringify(entry)); } catch { /* Memory only. */ }
      return entry.path;
    }

    window.addEventListener('paintlab:analytics-stop', () => {
      session?.controller.abort();
      session = undefined;
      try { sessionStorage.removeItem(storageKey); } catch { /* Already inaccessible. */ }
    });

    window.addEventListener('paintlab:analytics-start', () => {
      if (!window.paintLabAnalyticsAllowed || session) return;
      const first = currentPath();
      const active = { controller: new AbortController() };
      session = active;
      active.ready = fetch('/lead-paths.json', {
        signal: active.controller.signal, credentials: 'omit', referrerPolicy: 'no-referrer',
        mode: 'same-origin', redirect: 'error', cache: 'no-cache',
      }).then(response => response.ok ? response.json() : null).then(paths => {
        if (session !== active || !Array.isArray(paths)) return;
        active.paths = new Set(paths);
        remember(active, first);
      }).catch(() => { /* Never fall back to a pattern or an unverified path. */ });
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
      const active = session;
      const path = currentPath();
      if (!main || !active || !path) return;
      const type = main.dataset.leadType;
      const params = {
        page_language: document.documentElement.lang.split('-')[0],
        source_page_path: path,
        page_type: type,
        service_category: main.dataset.leadService || 'general',
        target_city: main.dataset.leadCity || 'torrevieja',
        cta_position: link.dataset.leadPosition || (link.closest('footer') ? 'footer' :
          link.closest('header') ? 'header' : link.closest('nav') ? 'navigation' : 'content'),
        page_location: origin + path,
      };
      if (main.dataset.leadProject) params.project_id = main.dataset.leadProject;

      let name;
      if (whatsapp) {
        name = 'whatsapp_click';
      } else if (target.protocol === 'tel:') {
        name = 'phone_click';
      } else if (target.origin === location.origin) {
        if (contactPaths.has(target.pathname) && target.pathname !== path) {
          name = 'contact_click';
        } else if (type === 'project' || type === 'portfolio') {
          const paths = (main.dataset.leadServicePaths || '').split(' ');
          if (paths.includes(target.pathname)) name = 'portfolio_service_click';
        }
        if (name) params.destination_path = target.pathname;
      }
      if (!name) return;
      active.ready.then(() => {
        if (!active.paths || (params.destination_path && !active.paths.has(params.destination_path))) return;
        const entry = remember(active, path);
        if (entry) window.gtag('event', name, { ...params, consented_entry_path: entry });
      });
    }
    window.addEventListener('click', track, true);
    window.addEventListener('auxclick', track, true);
  })();
`;
