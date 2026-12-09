"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/data/projects";

export function SiteFooter() {
  const pathname = usePathname() || "/";
  const isContactsPage = pathname.replace(/\/+$/, "") === "/contacts";

  return (
    <footer
      aria-label="Контакты и навигация"
      className="grid auto-rows-[1fr] bg-black text-white max-[850px]:auto-rows-auto"
    >
      {!isContactsPage && (
        <section
          aria-labelledby="footer-call-title"
          className="grid content-center bg-white px-[var(--gutter)] pt-[clamp(78px,7vw,112px)] pb-[clamp(76px,7vw,108px)] text-black min-[851px]:pt-[clamp(39px,3.5vw,56px)] min-[851px]:pb-[clamp(38px,3.5vw,54px)] max-[850px]:pt-[40px] max-[850px]:pb-[36px]"
        >
          <div className="mx-auto grid w-full max-w-[1320px] grid-cols-[1.04fr_0.96fr] items-end gap-[clamp(50px,6vw,120px)] max-[960px]:grid-cols-1 max-[960px]:gap-[48px] max-[850px]:gap-[30px]">
            <div>
              <span className="inline-flex items-center gap-[12px] text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em] text-[#777]">
                КОНТАКТЫ
              </span>
              <h2
                className="mt-[25px] mb-0 text-[clamp(57px,6.7vw,106px)] font-normal leading-[1.03] tracking-[-0.075em] min-[851px]:mt-[13px] max-[960px]:text-[clamp(61px,9vw,95px)] max-[700px]:mt-[26px] max-[700px]:text-[clamp(54px,12vw,79px)] max-[600px]:text-[clamp(55px,12vw,75px)]"
                id="footer-call-title"
              >
                Обсудим
                <br />
                <em className="not-italic">ваш проект.</em>
              </h2>
            </div>

            <div className="flex flex-col items-start pb-[8px] max-[960px]:max-w-[680px]">
              <span className="text-[10px] leading-[1.6] tracking-[0.15em] text-[#777]">
                ОБРАТИТЬСЯ В МАСТЕРСКУЮ
              </span>
              <a
                className="mt-[22px] block w-full min-w-0 break-words text-[clamp(24px,2.9vw,45px)] leading-[1.2] tracking-[-0.045em] text-black transition-colors duration-200 hover:text-[#777] min-[851px]:mt-[11px] max-[700px]:mt-[16px] max-[700px]:text-[clamp(23px,6.2vw,30px)] max-[600px]:text-[clamp(21px,5.5vw,28px)] max-[375px]:text-[21px]"
                href="mailto:dom.kozlovsky@mail.ru"
              >
                dom.kozlovsky@mail.ru
              </a>
              <div className="mt-[18px] flex w-full flex-col items-start gap-[28px] min-[851px]:mt-[9px] min-[851px]:gap-[14px] max-[850px]:gap-[20px] max-[700px]:mt-[14px]">
                <div className="grid min-w-0 justify-items-start gap-[6px]">
                  <a
                    className="text-[clamp(20px,2vw,29px)] leading-[1.3] tracking-[-0.035em] text-black transition-opacity duration-200 hover:opacity-60 max-[700px]:text-[21px]"
                    href="tel:+79037262656"
                  >
                    +7 903 726-26-56
                  </a>
                  <a
                    className="text-[clamp(20px,2vw,29px)] leading-[1.3] tracking-[-0.035em] text-black transition-opacity duration-200 hover:opacity-60 max-[700px]:text-[21px]"
                    href="tel:+79031700586"
                  >
                    +7 903 170-05-86
                  </a>
                </div>
                <Link
                  className="inline-flex h-[58px] min-h-[58px] w-[170px] max-w-full items-center justify-between gap-[10px] whitespace-nowrap bg-black px-[20px] py-[17px] text-[13px] text-white transition-colors duration-200 hover:bg-[#333]"
                  href="/contacts"
                >
                  Все контакты{" "}
                  <span aria-hidden="true" className="flex-none text-[20px] leading-none">
                    ↗
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="grid content-center bg-black px-[var(--gutter)] pt-[clamp(75px,8vw,130px)] pb-[32px] text-white min-[851px]:pt-[clamp(37.5px,4vw,65px)] min-[851px]:pb-[16px] max-[850px]:content-start max-[850px]:pt-[29px] max-[850px]:pb-[max(10px,env(safe-area-inset-bottom,0px))]">
        <div className="mx-auto grid w-full max-w-[calc(1690px-var(--gutter)*2)] grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-end gap-[70px] pb-0 min-[851px]:pb-[clamp(22px,2.5vw,36px)] max-[850px]:grid-cols-1 max-[850px]:items-start max-[850px]:gap-[24px]">
          <div className="flex flex-col items-start gap-[32px] pt-[3px] min-[851px]:gap-y-[16px] max-[850px]:gap-[14px] max-[850px]:pt-0">
            <Link
              aria-label="ДОМЪ — на главную"
              className="block w-[min(100%,470px)] max-[600px]:max-w-[460px] max-[375px]:w-full"
              href="/"
            >
              <Image
                alt="Архитектурно-монументальная мастерская ДОМЪ Юрия Козловского"
                className="block h-auto w-full object-contain invert"
                height={340}
                loading="lazy"
                src="/assets/brand/dom-full-logo.png"
                width={900}
              />
            </Link>
            <span className="pl-[2px] text-[10px] leading-[1.5] tracking-[0.11em] text-[#8f8f8f] max-[700px]:text-[9px] max-[700px]:tracking-[0.1em]">
              АРХИТЕКТУРА · ИСКУССТВО · МЕБЕЛЬ
            </span>
          </div>

          <div className="w-full min-w-0">
            <nav
              aria-label="Навигация по сайту"
              className="flex max-w-[390px] flex-wrap items-center justify-start gap-[16px_26px] pt-[8px] max-[850px]:max-w-none max-[850px]:gap-[12px_18px] max-[850px]:pt-0 max-[600px]:gap-[17px_22px]"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  className="text-[15px] tracking-[-0.03em] text-white transition-opacity duration-200 hover:opacity-55"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-[10px] flex flex-wrap gap-[6px_16px] text-[11px] text-[#aaa]">
              <Link className="hover:underline" href="/legal">
                Сведения о владельце
              </Link>
              <Link className="hover:underline" href="/privacy">
                Политика обработки персональных данных
              </Link>
            </div>

            <div className="mt-[15px] flex max-w-[1460px] items-start justify-between gap-[20px] border-t border-[#555] pt-[12px] text-[11px] leading-[1.5] text-[#aaa] max-[850px]:mt-[18px] max-[850px]:pt-[11px] max-[600px]:flex-col max-[600px]:gap-[6px] max-[600px]:text-[10px]">
              <span>© 1996–2026 · Юрий Козловский</span>
            </div>
          </div>
        </div>
      </section>
    </footer>
  );
}
