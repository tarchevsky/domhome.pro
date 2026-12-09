import type { Metadata } from "next";
import { SITE_URL } from "@/data/projects";

export const metadata: Metadata = {
  title: "Сведения о владельце сайта — ДОМЪ",
  description: "Владелец сайта мастерской ДОМЪ и адрес для обращений.",
  alternates: { canonical: `${SITE_URL}/legal/` },
  openGraph: {
    url: `${SITE_URL}/legal/`,
    title: "Сведения о владельце сайта — ДОМЪ",
    description: "Владелец сайта мастерской ДОМЪ и адрес для обращений.",
  },
};

export default function LegalPage() {
  return (
    <section className="wrap max-w-[780px] pt-[clamp(72px,7vw,118px)] pb-[48px] min-[851px]:pt-[clamp(36px,3.5vw,59px)] max-[850px]:pt-[44px]">
      <h1 className="mt-[20px] mb-[36px] text-[clamp(65px,10vw,160px)] font-normal leading-[0.95] tracking-[-0.09em] max-[850px]:text-[clamp(70px,12vw,125px)] max-[600px]:mt-[20px] max-[600px]:mb-[28px] max-[600px]:text-[clamp(52px,12.4vw,78px)]">
        Сведения о владельце сайта
      </h1>
      <p className="my-[16px] text-[16px] leading-[1.55]">
        <strong>Владелец сайта:</strong> Козловский Юрий Олегович
      </p>
      <p className="my-[16px] text-[16px] leading-[1.55]">
        <strong>Место нахождения:</strong> Россия, Московская область, городской округ Истра
      </p>
      <p className="my-[16px] text-[16px] leading-[1.55]">
        <strong>Адрес:</strong> Россия, Московская область, городской округ Истра, садовое
        товарищество Радуга, 135
      </p>
      <p className="my-[16px] text-[16px] leading-[1.55]">
        <strong>
          Электронная почта для обращений, в том числе по вопросам авторских прав:
        </strong>{" "}
        <a className="underline underline-offset-4" href="mailto:dom.kozlovsky@mail.ru">
          dom.kozlovsky@mail.ru
        </a>
        .
      </p>
    </section>
  );
}
