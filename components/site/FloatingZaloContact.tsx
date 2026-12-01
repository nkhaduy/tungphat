"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { TrackedLink } from "@/components/TrackedLink";
import { ZALO_URL } from "@/lib/seo";

export function FloatingZaloContact() {
  const liftRef = useRef(0);
  const [lift, setLift] = useState(0);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let frame = 0;
    const schedulePlacement = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const contact = document.querySelector<HTMLAnchorElement>(".floating-zalo");
        if (!contact) return;

        const current = contact.getBoundingClientRect();
        const currentLift = liftRef.current;
        const base = {
          top: current.top + currentLift,
          bottom: current.bottom + currentLift,
          left: current.left,
          right: current.right,
        };
        const targets = Array.from(document.querySelectorAll<HTMLElement>(
          'main a[href*="zalo"], footer a, footer button, nav[aria-label="Liên hệ nhanh"]',
        )).filter((target) => target !== contact && !contact.contains(target));

        let nextLift = 0;
        for (let pass = 0; pass <= targets.length; pass += 1) {
          const candidate = { ...base, top: base.top - nextLift, bottom: base.bottom - nextLift };
          let requiredLift = nextLift;
          for (const target of targets) {
            const targetRect = target.getBoundingClientRect();
            if (targetRect.width <= 0 || targetRect.height <= 0) continue;
            const overlapsHorizontally = candidate.left < targetRect.right
              && candidate.right > targetRect.left;
            const overlapsVertically = candidate.top < targetRect.bottom
              && candidate.bottom > targetRect.top;
            if (!overlapsHorizontally || !overlapsVertically) continue;
            requiredLift = Math.max(requiredLift, base.bottom - targetRect.top + 10);
          }
          if (requiredLift <= nextLift) break;
          nextLift = requiredLift;
        }

        const nextTop = base.top - nextLift;
        const canPlaceInViewport = nextTop >= 12 && base.bottom - nextLift <= window.innerHeight - 8;
        const roundedLift = Math.round(nextLift);
        if (liftRef.current !== roundedLift) {
          liftRef.current = roundedLift;
          setLift(roundedLift);
        }
        setUnavailable(!canPlaceInViewport);
      });
    };

    const resizeObserver = typeof ResizeObserver === "undefined"
      ? null
      : new ResizeObserver(schedulePlacement);
    for (const target of [document.body, document.querySelector("main"), document.querySelector("footer")]) {
      if (target) resizeObserver?.observe(target);
    }

    window.addEventListener("scroll", schedulePlacement, { passive: true });
    window.addEventListener("resize", schedulePlacement);
    schedulePlacement();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      resizeObserver?.disconnect();
      window.removeEventListener("scroll", schedulePlacement);
      window.removeEventListener("resize", schedulePlacement);
    };
  }, []);

  return (
    <TrackedLink
      href={ZALO_URL}
      target="_blank"
      rel="noopener noreferrer"
      eventName="click_zalo"
      eventProperties={{ location: "site_floating" }}
      aria-label="Liên hệ Zalo"
      title="Liên hệ Zalo"
      data-placement-lift={lift}
      data-unavailable={unavailable ? "true" : "false"}
      aria-hidden={unavailable ? "true" : undefined}
      tabIndex={unavailable ? -1 : undefined}
      className="floating-zalo group fixed z-[60] hidden h-[52px] w-[52px] place-items-center rounded-full border border-white bg-white p-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-wood-500 md:grid md:h-[58px] md:w-[58px]"
      style={{ "--floating-zalo-lift": `${lift}px` } as CSSProperties}
    >
      <Image src="/images/zalo-contact.png" alt="" width={58} height={58} sizes="58px" className="h-full w-full rounded-full object-contain" aria-hidden="true" />
      <span role="tooltip" className="floating-zalo-tooltip pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-forest-950 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">Liên hệ Zalo</span>
    </TrackedLink>
  );
}
