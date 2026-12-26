"use client";

import { useEffect, useRef, useState } from "react";

const consentKey = "paintlab-consent-v1";
const settingsEvent = "paintlab:cookie-settings";
const measurementId = "G-P54KMBNC0Z";
const disabledKey = "ga-disable-G-P54KMBNC0Z";
const denied = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" } as const;

type AnalyticsWindow = Window & {
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
  paintLabAnalyticsAllowed?: boolean;
  [disabledKey]?: boolean;
};

function startAnalytics() {
  const state = window as AnalyticsWindow;
  if (!state.paintLabAnalyticsAllowed) {
    state.paintLabAnalyticsAllowed = true;
    window.dispatchEvent(new Event("paintlab:analytics-start"));
  }
  state[disabledKey] = false;
  if (document.getElementById("paintlab-ga4-tag")) return;

  state.dataLayer ??= [];
  // Google tag reads commands queued as arguments objects before it loads.
  // eslint-disable-next-line prefer-rest-params
  state.gtag = function () { state.dataLayer?.push(arguments); };
  state.gtag("consent", "default", denied);
  state.gtag("consent", "update", { ...denied, analytics_storage: "granted" });
  state.gtag("js", new Date());
  state.gtag("config", measurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });

  const tag = document.createElement("script");
  tag.id = "paintlab-ga4-tag";
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
}

function stopAnalytics() {
  const state = window as AnalyticsWindow;
  const wasActive = state.paintLabAnalyticsAllowed === true;
  state.paintLabAnalyticsAllowed = false;
  state[disabledKey] = true;
  window.dispatchEvent(new Event("paintlab:analytics-stop"));

  const domains = location.hostname.endsWith(".pinturatorrevieja.com")
    ? ["", location.hostname, "pinturatorrevieja.com"] : ["", location.hostname];
  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=")[0];
    if (!/^_(?:ga(?:_[A-Z0-9]+)?|gid|gat(?:_[A-Za-z0-9_-]+)?|gcl_[A-Za-z0-9_-]+)$/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}`;
    }
  }
  return wasActive;
}

function readChoice() {
  try {
    const choice = localStorage.getItem(consentKey);
    return choice === "allow" || choice === "deny" ? choice : null;
  } catch {
    return null;
  }
}

export function CookieSettingsButton({ label }: { label: string }) {
  return <button type="button" onClick={() => window.dispatchEvent(new Event(settingsEvent))}
    className="inline-flex min-h-11 items-center text-sm text-white/70 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">{label}</button>;
}

type Props = {
  locale: string;
  copy: readonly [string, string, string, string, string, string, string, string, string];
};

export function CookieConsent({ locale, copy }: Props) {
  const [settings, intro, accept, reject, save, necessary, analytics, ads, privacy] = copy;
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const revocations = useRef<BroadcastChannel | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const sync = () => {
      const choice = readChoice();
      setAllowed(choice === "allow");
      setOpen(false);
      setExpanded(false);
      if (choice === "allow") startAnalytics();
      else if (stopAnalytics()) location.reload();
    };
    const show = () => {
      setAllowed((window as AnalyticsWindow).paintLabAnalyticsAllowed === true);
      setOpen(true);
      setExpanded(true);
      requestAnimationFrame(() => headingRef.current?.focus());
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === consentKey || event.key === null) sync();
    };
    // A tab with blocked storage may not receive storage events.
    try {
      revocations.current = new BroadcastChannel("paintlab-revoke");
      revocations.current.onmessage = () => {
        setAllowed(false);
        stopAnalytics();
      };
    } catch { /* Storage events remain available in supported contexts. */ }
    const onRestore = (event: PageTransitionEvent) => {
      if (event.persisted) sync();
    };
    sync();
    window.addEventListener("pageshow", onRestore);
    window.addEventListener(settingsEvent, show);
    window.addEventListener("storage", onStorage);
    return () => {
      revocations.current?.close();
      revocations.current = null;
      window.removeEventListener("pageshow", onRestore);
      window.removeEventListener(settingsEvent, show);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function choose(analyticsAllowed: boolean) {
    let saved = false;
    try {
      localStorage.setItem(consentKey, analyticsAllowed ? "allow" : "deny");
      saved = true;
    } catch { /* A choice still applies to this document. */ }
    if (!analyticsAllowed) revocations.current?.postMessage("deny");
    setAllowed(analyticsAllowed);
    setOpen(false);
    setExpanded(false);
    if (analyticsAllowed) startAnalytics();
    else if (stopAnalytics() && saved) location.reload();
  }

  if (!open) return null;
  const action = "min-h-11 min-w-0 rounded border border-white/30 bg-white/5 px-3 py-2 text-sm font-semibold text-white hover:border-redline focus-visible:outline focus-visible:outline-2 focus-visible:outline-white";
  return (
    <section aria-labelledby="cookie-consent-heading" data-cookie-panel
      className="fixed inset-x-4 bottom-24 z-40 max-h-[calc(100dvh-7rem)] max-w-md overflow-y-auto rounded-md border border-white/25 border-t-redline bg-[#111] p-3.5 text-white shadow-xl [overflow-wrap:anywhere] sm:bottom-5 sm:right-auto">
      <h2 id="cookie-consent-heading" tabIndex={-1} ref={headingRef} className="text-base font-semibold">{settings}</h2>
      <p className="mt-1 text-sm text-white/80">{intro}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button type="button" data-cookie-accept className={action} onClick={() => choose(true)}>{accept}</button>
        <button type="button" data-cookie-reject className={action} onClick={() => choose(false)}>{reject}</button>
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-4 text-sm">
        <button type="button" aria-expanded={expanded} aria-controls="cookie-consent-options"
          className="min-h-11 text-left underline underline-offset-4" onClick={() => setExpanded(!expanded)}>{settings}</button>
        <a href={`/${locale}/privacy`} className="inline-flex min-h-11 items-center underline underline-offset-4">{privacy}</a>
      </div>
      {expanded && <div id="cookie-consent-options" className="grid gap-1 border-t border-white/15 pt-2 text-sm text-white/80">
        <p>{necessary}</p>
        <label className="flex min-h-11 items-center gap-2">
          <input type="checkbox" checked={allowed} onChange={(event) => setAllowed(event.target.checked)} className="size-4 shrink-0 accent-redline" />
          {analytics}
        </label>
        <p>{ads}</p>
        <button type="button" className={`${action} mt-1`} onClick={() => choose(allowed)}>{save}</button>
      </div>}
    </section>
  );
}
