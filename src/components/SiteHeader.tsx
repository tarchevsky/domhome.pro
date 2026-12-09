"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/projects";

function normalizePath(path: string): string {
  if (path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
}

function isNavItemCurrent(itemHref: string, pathname: string): boolean {
  const current = normalizePath(pathname);
  const target = normalizePath(itemHref);
  if (target === "/") return current === "/";
  return current === target || current.startsWith(`${target}/`);
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 851px)");
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    mq.addEventListener("change", onMediaChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      mq.removeEventListener("change", onMediaChange);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-[100] h-[var(--header)] bg-black text-white max-[850px]:pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex h-full max-w-[1690px] items-center justify-between gap-[25px] px-[var(--gutter)]">
        <Link
          aria-label="ДОМЪ — на главную"
          className="flex shrink-0 items-center gap-[18px]"
          href="/"
          onClick={() => setOpenForPath(null)}
        >
          <Image
            alt="ДОМЪ"
            className="block h-auto max-h-[40px] w-[100px] object-contain invert max-[850px]:w-[92px]"
            height={36}
            src="/assets/brand/dom-mark.png"
            width={130}
          />
          <span className="max-w-[115px] text-[9px] font-semibold leading-[1.45] tracking-[0.08em] text-white max-[1100px]:hidden">
            МАСТЕРСКАЯ ЮРИЯ КОЗЛОВСКОГО
          </span>
        </Link>

        <nav
          aria-label="Основная навигация"
          className="flex items-center gap-[clamp(14px,2.7vw,48px)] whitespace-nowrap max-[1100px]:gap-[20px] max-[850px]:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const current = isNavItemCurrent(item.href, pathname);
            return (
              <Link
                aria-current={current ? "page" : undefined}
                className={`relative py-[10px] text-[12px] font-medium text-white transition-opacity duration-200 hover:opacity-65 min-[851px]:text-[14px] ${
                  current ? "opacity-65" : ""
                }`}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          aria-controls="mobile-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          className="relative hidden h-[44px] w-[44px] border-0 bg-transparent p-[8px] max-[850px]:block"
          onClick={() => setOpenForPath(menuOpen ? null : pathname)}
          ref={toggleRef}
          type="button"
        >
          <span
            className={`absolute left-[9px] h-px w-[26px] bg-white transition-[transform,rotate,top] duration-250 ${
              menuOpen ? "top-[22px] rotate-45" : "top-[17px] rotate-0"
            }`}
          />
          <span
            className={`absolute left-[9px] h-px w-[26px] bg-white transition-[transform,rotate,top] duration-250 ${
              menuOpen ? "top-[22px] -rotate-45" : "top-[26px] rotate-0"
            }`}
          />
        </button>
      </div>

      <nav
        aria-label="Мобильная навигация"
        className={`${
          menuOpen ? "flex" : "hidden"
        } fixed inset-x-0 top-[var(--header)] z-[101] h-[calc(100dvh-var(--header))] flex-col gap-0 overflow-auto bg-black px-[var(--gutter)] py-[40px] text-white min-[851px]:hidden`}
        id="mobile-nav"
      >
        {NAV_ITEMS.map((item) => {
          const current = isNavItemCurrent(item.href, pathname);
          return (
            <Link
              aria-current={current ? "page" : undefined}
              className={`py-[13px] text-[clamp(35px,8vw,60px)] font-normal tracking-[-0.06em] text-white transition-opacity duration-200 hover:opacity-65 max-[600px]:text-[clamp(38px,10vw,54px)] ${
                current ? "opacity-65" : ""
              }`}
              href={item.href}
              key={item.href}
              onClick={() => setOpenForPath(null)}
            >
              {item.label}
            </Link>
          );
        })}
        <div className="mt-auto pt-[40px] text-[11px] tracking-[0.1em] text-[#bbb]">
          Архитектура · Искусство · Мебель
        </div>
      </nav>
    </header>
  );
}
