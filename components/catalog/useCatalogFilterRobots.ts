"use client";

import { useEffect } from "react";
import { catalogRobotsContent } from "@/lib/catalog/url-state";

const selector = 'meta[name="robots"]';

export function useCatalogFilterRobots(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const original = document.head.querySelector<HTMLMetaElement>(selector);
    const originalContent = original?.content;
    const noindex = catalogRobotsContent(true) ?? "noindex, follow";
    const synchronize = () => {
      const tags = [...document.head.querySelectorAll<HTMLMetaElement>(selector)];
      const robots = tags[0] ?? document.createElement("meta");
      if (!tags.length) {
        robots.name = "robots";
        robots.dataset.catalogueFilterState = "true";
        document.head.appendChild(robots);
      }
      robots.content = noindex;
      tags.slice(1).forEach((duplicate) => duplicate.remove());
    };
    const observer = new MutationObserver(synchronize);
    observer.observe(document.head, { childList: true });
    synchronize();
    return () => {
      observer.disconnect();
      const tags = [...document.head.querySelectorAll<HTMLMetaElement>(selector)];
      if (original) {
        const robots = tags[0] ?? original;
        robots.content = originalContent ?? "index, follow";
        tags.slice(1).forEach((duplicate) => duplicate.remove());
      } else {
        tags.forEach((tag) => tag.remove());
      }
    };
  }, [active]);
}
