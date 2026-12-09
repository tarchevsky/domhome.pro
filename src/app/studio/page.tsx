import type { Metadata } from "next";
import Image from "next/image";
import { SITE_URL } from "@/data/projects";

export const metadata: Metadata = {
  title: "О мастерской Юрия Козловского — ДОМЪ, Москва",
  description:
    "Мастерская ДОМЪ работает с 1996 года. Юрий Козловский о подходе к архитектуре и искусству, работе с заказчиком и партнёрстве с «Гильдия.Москва».",
  alternates: { canonical: `${SITE_URL}/studio/` },
  openGraph: {
    url: `${SITE_URL}/studio/`,
    title: "О мастерской Юрия Козловского — ДОМЪ, Москва",
    description:
      "Мастерская ДОМЪ работает с 1996 года. Юрий Козловский о подходе к архитектуре и искусству, работе с заказчиком и партнёрстве с «Гильдия.Москва».",
    images: [
      {
        url: `${SITE_URL}/assets/social/studio-founder-1800.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Юрий Козловский",
      },
    ],
  },
  twitter: {
    title: "О мастерской Юрия Козловского — ДОМЪ, Москва",
    description:
      "Мастерская ДОМЪ работает с 1996 года. Юрий Козловский о подходе к архитектуре и искусству, работе с заказчиком и партнёрстве с «Гильдия.Москва».",
    images: [
      {
        url: `${SITE_URL}/assets/social/studio-founder-1800.jpg`,
        alt: "Юрий Козловский",
      },
    ],
  },
};

export default function StudioPage() {
  return (
    <>
      <section className="wrap bg-white pt-[clamp(72px,7vw,118px)] pb-[clamp(24px,3.6vw,55px)] text-black min-[851px]:pt-[clamp(36px,3.5vw,59px)] min-[851px]:pb-[clamp(12px,1.8vw,27.5px)] max-[850px]:pt-[34px] max-[600px]:pb-[26px]">
        <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
          Принципы работы
        </span>
        <h1 className="mt-[20px] mb-0 text-[clamp(65px,10vw,160px)] font-normal leading-[0.95] tracking-[-0.09em] max-[850px]:text-[clamp(70px,12vw,125px)] max-[600px]:text-[clamp(52px,12.4vw,78px)]">
          О мастерской
        </h1>
      </section>

      <section className="wrap grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-center gap-[clamp(30px,5vw,88px)] pb-0 max-[900px]:grid-cols-1 max-[900px]:items-start max-[900px]:gap-0">
        <figure className="m-0 block aspect-square min-h-0 w-full min-w-0 self-center overflow-hidden bg-[#090909] max-[900px]:order-2">
          <Image
            alt="Юрий Козловский"
            className="block h-full w-full object-contain object-center"
            decoding="async"
            height={2048}
            loading="eager"
            sizes="(max-width: 900px) 90vw, 50vw"
            src="/assets/images/studio-founder-800.webp"
            width={2048}
          />
        </figure>

        <div className="flex flex-col justify-center pt-[12px] pb-[16px] max-[900px]:order-1 max-[900px]:pt-0 max-[900px]:pb-[34px] max-[600px]:pb-[28px]">
          <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
            СЛОВО ОСНОВАТЕЛЯ
          </span>
          <h2 className="mt-[19px] mb-[29px] text-[clamp(38px,4.4vw,68px)] font-normal leading-[1.04] tracking-[-0.065em] max-[600px]:mt-[15px] max-[600px]:mb-[26px] max-[600px]:text-[clamp(37px,10.2vw,49px)]">
            Опыт разных
            <br />
            масштабов
          </h2>
          <blockquote className="m-0 border-0 p-0">
            <p className="mt-0 mb-[18px] max-w-[640px] text-[clamp(16px,1.3vw,19px)] leading-[1.58] text-[#333] max-[600px]:mb-[17px] max-[600px]:text-[16px] max-[600px]:leading-[1.55]">
              «Мы работаем с 1996 года, и за это время нам довелось решать задачи самого
              разного масштаба: проектировать интерьеры, жилые и общественные здания,
              заниматься реставрацией и реконструкцией, благоустройством и художественным
              оформлением архитектуры. Этот опыт научил нас видеть пространство целиком —
              от общего замысла до детали.
            </p>
            <p className="mt-0 mb-[18px] max-w-[640px] text-[clamp(16px,1.3vw,19px)] leading-[1.58] text-[#333] max-[600px]:mb-[17px] max-[600px]:text-[16px] max-[600px]:leading-[1.55]">
              Для меня важно, чтобы функциональность, архитектура и искусство поддерживали
              друг друга. Поэтому мы не ограничиваемся одним жанром: в зависимости от
              задачи проектируем пространство, интегрируем произведение искусства или
              создаём авторскую мебель в интерьер и архитектуру здания».
            </p>
          </blockquote>
          <div className="mt-[18px] flex flex-col gap-[6px] max-[600px]:mt-[22px]">
            <span className="text-[15px] font-semibold tracking-[-0.015em]">
              Юрий Козловский
            </span>
            <span className="max-w-[440px] text-[12px] leading-[1.45] text-[#6a6a6a]">
              Основатель архитектурно-монументальной мастерской «ДОМЪ»
            </span>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="studio-partner-heading"
        className="wrap grid grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)] items-center gap-[clamp(36px,5vw,88px)] pt-[clamp(90px,9vw,145px)] pb-[clamp(80px,8vw,125px)] min-[851px]:pt-[clamp(45px,4.5vw,72.5px)] min-[851px]:pb-[clamp(40px,4vw,62.5px)] max-[900px]:grid-cols-1 max-[900px]:gap-[32px] max-[900px]:pt-[78px] max-[900px]:pb-[72px] max-[600px]:gap-[28px] max-[600px]:pt-[70px] max-[600px]:pb-[60px]"
      >
        <div className="min-w-0 max-w-[640px] max-[900px]:max-w-[760px]">
          <span className="mb-[18px] block text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
            СЛОВО ПАРТНЁРА
          </span>
          <h2
            className="mt-0 mb-[29px] text-[clamp(38px,4.4vw,68px)] font-normal leading-[1.04] tracking-[-0.065em] max-[600px]:mt-[15px] max-[600px]:mb-[26px] max-[600px]:text-[clamp(37px,10.2vw,49px)]"
            id="studio-partner-heading"
          >
            Искусство
            <br />в пространстве
          </h2>
          <blockquote className="m-0 border-0 p-0">
            <p className="m-0 max-w-[640px] text-[clamp(16px,1.3vw,19px)] leading-[1.58] text-[#333] max-[600px]:text-[16px] max-[600px]:leading-[1.55]">
              «Мы убеждены, что искусство не просто украшает пространство, а формирует его
              характер. В „Гильдии.Москва“ мы создаём живописные, графические и
              скульптурные произведения для частных квартир и домов, ресторанов, офисов и
              других общественных интерьеров. Работая вместе с архитекторами и
              дизайнерами, мы ищем для каждого проекта собственное художественное решение —
              от отдельного произведения до масштабной композиции, органично связанной с
              архитектурой».
            </p>
          </blockquote>
          <div className="mt-[34px] flex flex-col gap-[6px] max-[600px]:mt-[32px]">
            <span className="text-[15px] font-semibold tracking-[-0.015em]">
              Василий Козловский
            </span>
            <span className="max-w-[440px] text-[12px] leading-[1.45] text-[#6a6a6a]">
              Основатель студии художественного дизайна «Гильдия.Москва»
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-[18px] max-[900px]:max-w-[780px] max-[900px]:gap-[14px]">
          <figure className="relative m-0 block aspect-square min-h-0 w-full overflow-hidden bg-[#202020]">
            <Image
              alt="Василий Козловский"
              className="block h-full w-full object-contain object-center"
              decoding="async"
              height={2048}
              loading="lazy"
              sizes="(max-width: 900px) 90vw, 50vw"
              src="/assets/images/guild-founder-800.webp"
              width={2048}
            />
          </figure>
          <a
            aria-label="Перейти на сайт художественной студии Гильдия.Москва"
            className="flex min-h-[54px] w-full items-center justify-between gap-[20px] bg-black px-[26px] py-[12px] text-[clamp(15px,1.4vw,19px)] font-semibold leading-[1.22] tracking-[-0.025em] text-white transition-colors duration-200 hover:bg-[#333] max-[600px]:min-h-[50px] max-[600px]:px-[20px] max-[600px]:text-[16px]"
            href="https://guild.moscow/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span>На сайт «Гильдия.Москва»</span>
            <span
              aria-hidden="true"
              className="flex-none text-[24px] font-normal leading-none max-[600px]:text-[22px]"
            >
              ↗
            </span>
          </a>
        </div>
      </section>

      <section className="mt-0 w-full bg-black px-[max(var(--gutter),calc((100vw-1460px)/2))] pt-[clamp(70px,8vw,115px)] pb-[clamp(72px,7.5vw,110px)] text-white min-[851px]:pt-[clamp(35px,4vw,57.5px)] min-[851px]:pb-[clamp(36px,3.75vw,55px)] max-[600px]:pt-[70px] max-[600px]:pb-[76px]">
        <div className="mx-auto mb-[clamp(23px,2.8vw,38px)] flex max-w-[1240px] items-end justify-between gap-[22px] max-[600px]:mb-[44px] max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[17px]">
          <div>
            <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
              РАБОТА С ЗАКАЗЧИКОМ
            </span>
            <h2 className="mt-[17px] mb-0 text-[clamp(36px,4.5vw,68px)] font-normal leading-[1.01] tracking-[-0.07em] max-[600px]:text-[clamp(36px,9.2vw,49px)]">
              От замысла к реализации
            </h2>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1240px] grid-cols-3 gap-[clamp(24px,3vw,56px)] max-[600px]:grid-cols-1 max-[600px]:gap-[40px]">
          <div>
            <span className="text-[11px] text-[#aaa]">01 / ЗНАКОМСТВО</span>
            <h3 className="mt-[23px] mb-[19px] text-[clamp(25px,2.5vw,38px)] font-normal leading-[1.16] tracking-[-0.05em] max-[600px]:mt-[15px] max-[600px]:mb-[13px] max-[600px]:text-[28px]">
              Изучаем задачу
            </h3>
            <p className="m-0 max-w-[350px] text-[clamp(15px,1.15vw,17px)] leading-[1.56] text-[#c9c9c9] max-[600px]:max-w-[540px] max-[600px]:text-[16px] max-[600px]:leading-[1.52]">
              Обсуждаем ваши цели, изучаем объект, исходные материалы и ограничения. Вместе
              определяем объём работ, ориентиры по срокам и бюджету, фиксируем
              договорённости перед началом проекта.
            </p>
          </div>
          <div>
            <span className="text-[11px] text-[#aaa]">02 / ПРОЕКТ</span>
            <h3 className="mt-[23px] mb-[19px] text-[clamp(25px,2.5vw,38px)] font-normal leading-[1.16] tracking-[-0.05em] max-[600px]:mt-[15px] max-[600px]:mb-[13px] max-[600px]:text-[28px]">
              Разрабатываем решение
            </h3>
            <p className="m-0 max-w-[350px] text-[clamp(15px,1.15vw,17px)] leading-[1.56] text-[#c9c9c9] max-[600px]:max-w-[540px] max-[600px]:text-[16px] max-[600px]:leading-[1.52]">
              Предлагаем художественную и пространственную концепцию, готовим эскизы и
              необходимые проектные материалы. Согласовываем с вами ключевые решения,
              материалы и детали будущей реализации.
            </p>
          </div>
          <div>
            <span className="text-[11px] text-[#aaa]">03 / РЕАЛИЗАЦИЯ</span>
            <h3 className="mt-[23px] mb-[19px] text-[clamp(25px,2.5vw,38px)] font-normal leading-[1.16] tracking-[-0.05em] max-[600px]:mt-[15px] max-[600px]:mb-[13px] max-[600px]:text-[28px]">
              Сопровождаем воплощение
            </h3>
            <p className="m-0 max-w-[350px] text-[clamp(15px,1.15vw,17px)] leading-[1.56] text-[#c9c9c9] max-[600px]:max-w-[540px] max-[600px]:text-[16px] max-[600px]:leading-[1.52]">
              В рамках согласованного объёма сопровождаем работы и взаимодействуем с
              исполнителями, проверяем соответствие результата проекту и решаем возникающие
              вопросы до завершения заказа.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
