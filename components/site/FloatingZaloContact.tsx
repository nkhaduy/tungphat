"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { TrackedLink } from "@/components/TrackedLink";
import { ZALO_URL } from "@/lib/seo";

export function FloatingZaloContact() {
  const [footerVisible, setFooterVisible] = useState(false);
  const [primaryContactVisible, setPrimaryContactVisible] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    const contacts = document.querySelectorAll('main a[href*="zalo"]');
    const observers: IntersectionObserver[] = [];

    if ("IntersectionObserver" in window && footer) {
      const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { rootMargin: "0px 0px -16% 0px" });
      observer.observe(footer);
      observers.push(observer);
    }

    if ("IntersectionObserver" in window && contacts.length) {
      const visibleContacts = new Set<Element>();
      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visibleContacts.add(entry.target);
          else visibleContacts.delete(entry.target);
        }
        setPrimaryContactVisible(visibleContacts.size > 0);
      }, { threshold: 0.05 });
      contacts.forEach((contact) => observer.observe(contact));
      observers.push(observer);
    }

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const contactObscured = footerVisible || primaryContactVisible;

  return (
    <TrackedLink
      href={ZALO_URL}
      target="_blank"
      rel="noopener noreferrer"
      eventName="click_zalo"
      eventProperties={{ location: "site_floating" }}
      aria-label="Liên hệ Zalo"
      title="Liên hệ Zalo"
      data-footer-visible={footerVisible ? "true" : "false"}
      data-contact-visible={primaryContactVisible ? "true" : "false"}
      aria-hidden={contactObscured ? "true" : undefined}
      tabIndex={contactObscured ? -1 : undefined}
      className="floating-zalo group fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-[60] grid h-[52px] w-[52px] place-items-center rounded-full border border-white bg-white p-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-wood-500 md:bottom-5 md:right-5 md:h-[58px] md:w-[58px]"
    >
      <Image src="/images/zalo-contact.png" alt="" width={58} height={58} sizes="58px" className="h-full w-full rounded-full object-contain" aria-hidden="true" />
      <span role="tooltip" className="floating-zalo-tooltip pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-md bg-forest-950 px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-card transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">Liên hệ Zalo</span>
    </TrackedLink>
  );
}
