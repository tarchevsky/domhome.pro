import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Страница не найдена — ДОМЪ",
  description: "Эта страница недоступна.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="wrap pt-[clamp(72px,7vw,118px)] pb-[clamp(34px,4vw,60px)] min-[851px]:pt-[clamp(36px,3.5vw,59px)] min-[851px]:pb-[clamp(17px,2vw,30px)] max-[850px]:pt-[44px] max-[700px]:pb-[34px]">
      <h1 className="mt-[20px] mb-[36px] text-[clamp(65px,10vw,160px)] font-normal leading-[0.95] tracking-[-0.09em] max-[850px]:text-[clamp(70px,12vw,125px)] max-[600px]:mt-[20px] max-[600px]:mb-[28px] max-[600px]:text-[clamp(52px,12.4vw,78px)]">
        Страница не найдена
      </h1>
      <p>Возможно, её адрес изменился.</p>
      <p>
        <Link className="underline underline-offset-4" href="/">
          На главную
        </Link>
      </p>
    </section>
  );
}
