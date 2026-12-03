"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  MobileNavigation,
  type NavigationChild,
  type NavigationItem,
} from "@/components/site/MobileNavigation";
import { TrackedLink } from "@/components/TrackedLink";
import { useLang } from "@/lib/i18n-context";
import {
  getSiteHeaderClasses,
  type SiteHeaderTone,
} from "@/lib/site-header";
import { ZALO_URL } from "@/lib/seo";
import { homeProductCards } from "@/lib/product-taxonomy";

export function SiteHeader({ tone = "light" }: { tone?: SiteHeaderTone }) {
  const { lang, setLang } = useLang();
  const pathname = (usePathname() || "/").replace(/\/$/, "") || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const pendingDropdownFocusRef = useRef<"first" | "last" | null>(null);
  const restoreDropdownTriggerFocusRef = useRef(false);
  const navigationRef = useRef<HTMLElement>(null);
  const languageLabel =
    lang === "vi"
      ? "Chuyển ngôn ngữ VI | EN"
      : "Switch language VI | EN";
  const materialChildren: NavigationChild[] = homeProductCards.map((card) => ({
    label: card.title,
    href: card.href,
    active: pathname === card.href.replace(/\/$/u, ""),
    prefetch: false,
  }));
  const items: NavigationItem[] = [
    {
      label: lang === "vi" ? "Sản phẩm" : "Materials",
      href: "/san-pham",
      active: pathname === "/san-pham" || materialChildren.some((child) => child.active),
      children: materialChildren,
    },
    {
      label: lang === "vi" ? "Mã màu" : "Color codes",
      href: "/catalogue",
      prefetch: false,
      active: pathname === "/catalogue" || pathname.startsWith("/catalogue/") || pathname.startsWith("/ma-mau-melamine/"),
    },
    {
      label: lang === "vi" ? "Cắt CNC" : "Cutting & CNC",
      href: "/gia-cong-cnc",
      active: pathname === "/gia-cong-cnc" || pathname === "/cat-cnc-go" || pathname === "/gia-cong-cnc-mdf",
    },
    {
      label: lang === "vi" ? "Bài viết" : "Articles",
      href: "/bai-viet",
      active: pathname.startsWith("/bai-viet"),
    },
    {
      label: lang === "vi" ? "Liên hệ" : "Contact",
      href: "/lien-he",
      active: pathname === "/lien-he" || pathname === "/bao-gia",
    },
  ];

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const handleDropdownKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && openDropdown) {
      setOpenDropdown(null);
      restoreDropdownTriggerFocusRef.current = true;
      event.preventDefault();
      return;
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && openDropdown) {
      const links = navigationRef.current?.querySelectorAll<HTMLElement>(`#site-navigation-menu-sanpham a`);
      if (!links?.length) return;
      event.preventDefault();
      const current = Array.from(links).indexOf(document.activeElement as HTMLElement);
      const next = event.key === "ArrowDown" ? (current + 1) % links.length : (current <= 0 ? links.length - 1 : current - 1);
      links[next]?.focus();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      if (event.target !== dropdownTriggerRef.current) return;
      const links = navigationRef.current?.querySelectorAll<HTMLElement>("#site-navigation-menu-sanpham a");
      if (!links?.length) return;
      event.preventDefault();
      pendingDropdownFocusRef.current = event.key === "ArrowUp" ? "last" : "first";
      setOpenDropdown("/san-pham");
    }
  };

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 12);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (navigationRef.current && !navigationRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("click", closeOnOutsideClick);
    return () => document.removeEventListener("click", closeOnOutsideClick);
  }, []);

  useLayoutEffect(() => {
    if (openDropdown) {
      const pendingFocus = pendingDropdownFocusRef.current;
      if (!pendingFocus) return;
      const menu = navigationRef.current?.querySelector<HTMLElement>("#site-navigation-menu-sanpham");
      if (!menu) return;

      const focusPendingItem = () => {
        const links = menu.querySelectorAll<HTMLElement>("a");
        const targetIndex = pendingFocus === "last" ? links.length - 1 : 0;
        const target = links[targetIndex];
        if (getComputedStyle(menu).visibility === "hidden") return;
        target?.focus();
        if (document.activeElement === target) pendingDropdownFocusRef.current = null;
      };

      if (getComputedStyle(menu).visibility !== "hidden") {
        focusPendingItem();
        return;
      }

      // The visibility transition keeps the submenu hidden until its opening
      // transition completes, so wait for it before moving keyboard focus.
      const onTransitionEnd = (event: TransitionEvent) => {
        if (event.target === menu && event.propertyName === "visibility") {
          focusPendingItem();
        }
      };
      menu.addEventListener("transitionend", onTransitionEnd);
      const fallbackTimer = window.setTimeout(focusPendingItem, 250);
      return () => {
        menu.removeEventListener("transitionend", onTransitionEnd);
        window.clearTimeout(fallbackTimer);
      };
    }

    if (restoreDropdownTriggerFocusRef.current) {
      restoreDropdownTriggerFocusRef.current = false;
      dropdownTriggerRef.current?.focus();
    }
  }, [openDropdown]);

  return (
    <>
      <header
        className={`site-header sticky top-0 z-50 ${getSiteHeaderClasses(scrolled, tone)}`}
        data-scrolled={scrolled ? "true" : "false"}
        data-tone={tone}
      >
        <div className="container-shell flex h-[80px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="Tùng Phát - Trang chủ"
            className="relative block h-[50px] w-[210px] shrink-0 sm:w-[236px]"
          >
            <Image
              src="/logo-horizontal.webp"
              alt="Tùng Phát"
              fill
              sizes="236px"
              priority
              className="site-header-logo site-header-logo--default object-contain object-left"
            />
            <Image
              src="/logo-horizontal-white.png"
              alt=""
              fill
              sizes="236px"
              loading="eager"
              className="site-header-logo site-header-logo--inverse object-contain object-left"
              aria-hidden="true"
            />
          </Link>
          <nav
            ref={navigationRef}
            aria-label="Điều hướng chính"
            onKeyDown={handleDropdownKeyDown}
            className="hidden items-center gap-3 xl:flex"
          >
            {items.map((item) => (
              item.children?.length ? (() => {
                const dropdownId = `site-navigation-menu-${item.href.replaceAll("/", "-").replaceAll("-", "")}`;
                const isOpen = openDropdown === item.href;
                return (
                  <div
                    key={`${item.label}-${item.href}`}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.href)}
                    onMouseLeave={() => setOpenDropdown((current) => current === item.href ? null : current)}
                  >
                    <button
                      ref={item.href === "/san-pham" ? dropdownTriggerRef : undefined}
                      type="button"
                      aria-expanded={openDropdown === item.href}
                      aria-controls={dropdownId}
                      onClick={() => setOpenDropdown(isOpen ? null : item.href)}
                      className={`site-header-nav-link inline-flex min-h-11 items-center gap-1 rounded-sm text-[13px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wood-500 ${item.active ? "site-header-nav-link--active" : "hover:text-wood-600"}`}
                    >
                      {item.label}<ChevronDown size={15} aria-hidden="true" className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <div id={dropdownId} aria-hidden={!isOpen} className={`absolute left-1/2 top-full z-20 w-[min(78vw,560px)] -translate-x-1/2 pt-2 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
                      <div className="grid grid-cols-2 rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_8px_18px_rgba(7,59,40,.07),0_20px_44px_rgba(7,59,40,.11)]">
                        {item.children.map((child) => (
                          <Link key={`${child.label}-${child.href}`} href={child.href} prefetch={child.prefetch} aria-current={child.active ? "page" : undefined} tabIndex={isOpen ? undefined : -1} onClick={() => setOpenDropdown(null)} className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium leading-5 transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-wood-500 ${child.active ? "bg-[#f7f2eb] text-wood-700" : "text-slate-700 hover:bg-[#f5f7f4] hover:text-forest-950"}`}>
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })() : (
                <Link
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  prefetch={item.prefetch}
                  aria-current={item.active ? "page" : undefined}
                  onClick={() => setOpenDropdown(null)}
                  className={`site-header-nav-link relative inline-flex min-h-11 items-center text-[13px] font-semibold transition-colors ${item.active ? "site-header-nav-link--active after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:bg-wood-500" : "hover:text-wood-600"}`}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setLang(lang === "vi" ? "en" : "vi")}
            aria-label={languageLabel}
            className="site-header-language hidden min-h-11 shrink-0 items-center gap-1 px-1 text-[11px] font-extrabold xl:inline-flex"
          >
            <span className={lang === "vi" ? "text-wood-500" : ""}>VI</span>
            <span aria-hidden="true" className="site-header-language-divider">|</span>
            <span className={lang === "en" ? "text-wood-500" : ""}>EN</span>
          </button>
          <TrackedLink
            href={ZALO_URL}
            target="_blank"
            rel="noopener noreferrer"
            eventName="request_quote"
            eventProperties={{ location: "site_header", channel: "zalo" }}
            aria-label="Liên hệ Zalo qua số 0909 259 160"
            className="pressable hidden min-h-[52px] items-center justify-center gap-2 bg-wood-500 px-5 text-sm font-extrabold tabular-nums text-white shadow-[0_8px_20px_rgba(184,77,0,.2)] hover:bg-wood-600 xl:inline-flex"
          >
            <MessageCircle size={16} aria-hidden="true" />
            0909 259 160
          </TrackedLink>
          <button
            ref={triggerRef}
            type="button"
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            aria-controls="site-mobile-navigation"
            onClick={() => setMenuOpen(true)}
            className="site-header-menu pressable grid h-12 w-12 place-items-center border hover:border-wood-500 hover:text-wood-600 xl:hidden"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="site-mobile-navigation">
        <MobileNavigation
          open={menuOpen}
          items={items}
          lang={lang}
          languageLabel={languageLabel}
          onClose={closeMenu}
          onToggleLanguage={() => setLang(lang === "vi" ? "en" : "vi")}
        />
      </div>
    </>
  );
}
