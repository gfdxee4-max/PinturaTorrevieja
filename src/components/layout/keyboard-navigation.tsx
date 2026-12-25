"use client";

import { useEffect } from "react";

export function KeyboardNavigation({ label }: { label: string }) {
  useEffect(() => {
    function closeOutside(event: Event) {
      for (const panel of document.querySelectorAll<HTMLDetailsElement>("header details[open]")) {
        if (event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
      }
    }

    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !(event.target instanceof Element)) return;
      const panel = event.target.closest<HTMLDetailsElement>("header details[open]");
      if (panel) {
        panel.open = false;
        panel.querySelector("summary")?.focus();
      }
    }

    document.addEventListener("focusin", closeOutside);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function skipNavigation() {
    const main = document.querySelector("main");
    if (!main) return;
    main.tabIndex = -1;
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: "start" });
  }

  return (
    <button type="button" onClick={skipNavigation}
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-black focus:p-3 focus:text-white">
      {label}
    </button>
  );
}
