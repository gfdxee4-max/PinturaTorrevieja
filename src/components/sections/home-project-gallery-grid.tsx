"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function HomeProjectGalleryGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const node = grid.current;
    if (!node) return;
    const reveal = () => {
      node.removeAttribute("data-thumbnails-pending");
      node.querySelectorAll("img").forEach(image => { image.loading = "eager"; });
    };
    if (!("IntersectionObserver" in window)) {
      reveal();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      reveal();
      observer.disconnect();
    }, { rootMargin: "80px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <ul ref={grid} data-home-project-gallery data-thumbnails-pending className="mx-auto grid max-w-7xl grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
      {children}
    </ul>
  );
}
