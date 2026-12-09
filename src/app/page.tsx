import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { FEATURED_PROJECTS, SITE_URL } from "@/data/projects";

export const metadata: Metadata = {
  title: "ДОМЪ — интерьеры, монументальное искусство и мебель в Москве",
  description:
    "Архитектурно-монументальная мастерская Юрия Козловского в Москве. Жилые интерьеры, росписи и авторская мебель. Портфолио и контакты.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    url: `${SITE_URL}/`,
    title: "ДОМЪ — интерьеры, монументальное искусство и мебель в Москве",
    description:
      "Архитектурно-монументальная мастерская Юрия Козловского в Москве. Жилые интерьеры, росписи и авторская мебель. Портфолио и контакты.",
    images: [
      {
        url: `${SITE_URL}/assets/social/apartment-design-1-1536.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Фотография 1 — Проектирование квартир",
      },
    ],
  },
  twitter: {
    title: "ДОМЪ — интерьеры, монументальное искусство и мебель в Москве",
    description:
      "Архитектурно-монументальная мастерская Юрия Козловского в Москве. Жилые интерьеры, росписи и авторская мебель. Портфолио и контакты.",
    images: [
      {
        url: `${SITE_URL}/assets/social/apartment-design-1-1536.jpg`,
        alt: "Фотография 1 — Проектирование квартир",
      },
    ],
  },
};

const HOME_DIRECTIONS = [
  {
    href: "/directions/#interiors",
    ariaLabel: "Перейти к направлению Проектирование интерьеров",
    numeral: "01 / НАПРАВЛЕНИЕ",
    title: "Проектирование интерьеров",
    copy: "Проектирование жилых и общественных пространств: планировочные решения, архитектурная логика интерьера и формирование целостной среды.",
    image: {
      src: "/assets/images/direction-interiors-800.webp",
      srcSet:
        "/assets/images/direction-interiors-480.webp 480w, /assets/images/direction-interiors-800.webp 800w, /assets/images/direction-interiors-1280.webp 1280w, /assets/images/direction-interiors-1536.webp 1536w",
      width: 1536,
      height: 1086,
      alt: "Проектирование интерьеров — спальня с лаконичной архитектурой и светлой отделкой",
    },
  },
  {
    href: "/directions/#monumental",
    ariaLabel: "Перейти к направлению Монументально-декоративное искусство",
    numeral: "02 / НАПРАВЛЕНИЕ",
    title: "Монументально-декоративное искусство",
    copy: "Создание произведений для интерьеров и архитектуры: от художественных акцентов в пространстве до монументальных работ, поддерживающих образ здания.",
    image: {
      src: "/assets/images/direction-monumental-800.webp",
      srcSet:
        "/assets/images/direction-monumental-480.webp 480w, /assets/images/direction-monumental-800.webp 800w, /assets/images/direction-monumental-1280.webp 1280w, /assets/images/direction-monumental-1536.webp 1536w",
      width: 1536,
      height: 1157,
      alt: "Монументально-декоративное искусство — композиция с конями и фигурами",
    },
  },
  {
    href: "/directions/#furniture",
    ariaLabel: "Перейти к направлению Авторская мебель",
    numeral: "03 / НАПРАВЛЕНИЕ",
    title: "Авторская мебель",
    copy: "Проектирование и создание авторской мебели для конкретного пространства — как самостоятельных предметов и как части общей интерьерной композиции.",
    image: {
      src: "/assets/images/direction-furniture-800.webp",
      srcSet:
        "/assets/images/direction-furniture-480.webp 480w, /assets/images/direction-furniture-800.webp 800w, /assets/images/direction-furniture-1280.webp 1280w, /assets/images/direction-furniture-1536.webp 1536w",
      width: 1536,
      height: 1185,
      alt: "Авторская мебель — стол, кресло и подставка",
    },
  },
] as const;

const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "ДОМЪ",
  alternateName: "Архитектурно-монументальная мастерская ДОМЪ",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/assets/brand/dom-full-logo.png`,
  founder: { "@type": "Person", name: "Юрий Козловский" },
  email: "dom.kozlovsky@mail.ru",
  telephone: "+79037262656",
};

const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "ДОМЪ",
  url: `${SITE_URL}/`,
  inLanguage: "ru",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

export default function HomePage() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }}
        type="application/ld+json"
      />
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBSITE_LD) }}
        type="application/ld+json"
      />

      <section
        aria-labelledby="hero-heading"
        className="hero-home-short relative flex min-h-[calc(100svh-var(--header))] w-full flex-col justify-between bg-black px-[var(--gutter)] pt-[clamp(34px,4vw,66px)] pb-[30px] text-white max-[850px]:pt-[32px] max-[850px]:pb-[28px] max-[600px]:pt-[24px] max-[600px]:pb-[20px]"
      >
        <div className="hero-home-grid-short mx-auto flex w-full max-w-[1100px] flex-1 flex-col content-center items-center justify-center gap-[clamp(46px,7vh,110px)] pt-[clamp(38px,6vh,72px)] pb-[clamp(34px,5.5vh,64px)] max-[900px]:gap-[42px] max-[900px]:pt-[34px] max-[900px]:pb-[44px] max-[850px]:gap-[48px] max-[600px]:justify-around max-[600px]:gap-[40px] max-[600px]:py-[18px] max-[375px]:gap-[28px]">
          <div className="flex w-full max-w-[760px] min-w-0 flex-col items-center gap-[24px] text-center max-[900px]:gap-[22px] max-[600px]:gap-[18px]">
            <h1 className="m-0 w-full font-[inherit]" id="hero-heading">
              <Image
                alt="ДОМЪ — архитектурно-монументальная мастерская Юрия Козловского"
                className="mx-auto my-[2px] block h-auto w-[min(100%,560px)] max-w-[560px] object-contain invert max-[600px]:mt-[4px] max-[600px]:mb-[6px] max-[600px]:w-[min(100%,340px)]"
                height={340}
                loading="eager"
                src="/assets/brand/dom-full-logo.png"
                width={900}
              />
            </h1>
            <p className="m-0 max-w-[680px] text-[clamp(17px,1.6vw,23px)] leading-[1.47] tracking-[-0.025em] text-white max-[600px]:max-w-[330px] max-[600px]:text-[16px] max-[600px]:leading-[1.44]">
              Мы создаём интерьеры, монументально-декоративные произведения и авторскую
              мебель, объединяя искусство с архитектурой пространства.
            </p>
            <Link
              className="mt-[2px] inline-flex items-center justify-between gap-[10px] whitespace-nowrap text-[13px] text-white transition-[gap,opacity] duration-300 hover:gap-[22px] hover:opacity-65 max-[600px]:mt-0 max-[600px]:min-h-[24px] max-[600px]:text-[12px]"
              href="/projects"
            >
              Смотреть проекты{" "}
              <span aria-hidden="true" className="text-[19px]">
                ↗
              </span>
            </Link>
          </div>

          <div className="w-full max-w-[840px] min-w-0 self-center p-0 text-white max-[900px]:max-w-full max-[600px]:max-w-[340px]">
            <div className="hidden">
              <span>Направления</span>
              <p>Три основных направления мастерской.</p>
            </div>
            <ol className="m-0 grid list-none grid-cols-3 items-start gap-[clamp(12px,2vw,28px)] p-0 max-[900px]:gap-[18px] max-[850px]:gap-[16px] max-[600px]:grid-cols-1 max-[600px]:gap-[16px] max-[375px]:gap-[11px]">
              <li className="flex flex-col items-center gap-[14px] p-0 text-center max-[600px]:flex-row max-[600px]:items-baseline max-[600px]:justify-center max-[600px]:gap-[9px]">
                <span className="p-0 text-[11px] tabular-nums text-[#a8a8a8] max-[600px]:text-[10px]">
                  01
                </span>
                <span className="text-balance text-[clamp(16px,1.65vw,24px)] leading-[1.17] tracking-[-0.04em] max-[850px]:text-[19px] max-[600px]:text-[18px] max-[600px]:leading-[1.13] max-[375px]:text-[16px]">
                  Жилые интерьеры
                </span>
              </li>
              <li className="flex flex-col items-center gap-[14px] p-0 text-center max-[600px]:flex-row max-[600px]:items-baseline max-[600px]:justify-center max-[600px]:gap-[9px]">
                <span className="p-0 text-[11px] tabular-nums text-[#a8a8a8] max-[600px]:text-[10px]">
                  02
                </span>
                <span className="text-balance text-[clamp(16px,1.65vw,24px)] leading-[1.17] tracking-[-0.04em] max-[850px]:text-[19px] max-[600px]:text-[18px] max-[600px]:leading-[1.13] max-[375px]:text-[16px]">
                  Монументально-декоративное искусство
                </span>
              </li>
              <li className="flex flex-col items-center gap-[14px] p-0 text-center max-[600px]:flex-row max-[600px]:items-baseline max-[600px]:justify-center max-[600px]:gap-[9px]">
                <span className="p-0 text-[11px] tabular-nums text-[#a8a8a8] max-[600px]:text-[10px]">
                  03
                </span>
                <span className="text-balance text-[clamp(16px,1.65vw,24px)] leading-[1.17] tracking-[-0.04em] max-[850px]:text-[19px] max-[600px]:text-[18px] max-[600px]:leading-[1.13] max-[375px]:text-[16px]">
                  Авторская мебель
                </span>
              </li>
            </ol>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[1460px] justify-between gap-[20px] pt-[34px] text-[10px] tracking-[0.1em] text-[#979797] max-[600px]:flex-row max-[600px]:gap-[8px] max-[600px]:pt-[16px] max-[600px]:text-[8px]">
          <span className="max-[600px]:leading-[1.4]">С 1996 ГОДА</span>
          <span className="max-[600px]:text-right max-[600px]:leading-[1.4]">МОСКВА</span>
        </div>
      </section>

      <section
        className="wrap bg-white pt-[clamp(96px,11vw,166px)] pb-[clamp(110px,10vw,170px)] text-black min-[851px]:pt-[clamp(48px,5.5vw,83px)] min-[851px]:pb-[clamp(55px,5vw,85px)] max-[600px]:pt-[86px] max-[600px]:pb-[105px]"
        id="work"
      >
        <div className="mb-[32px] flex items-end justify-between gap-[22px] max-[600px]:mb-[35px] max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[17px]">
          <div>
            <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
              01 / ИЗБРАННЫЕ ПРОЕКТЫ
            </span>
            <h2 className="mt-[17px] mb-0 text-[clamp(34px,4.1vw,60px)] font-normal leading-[1.01] tracking-[-0.07em] max-[600px]:text-[clamp(40px,10vw,55px)]">
              Избранные проекты
            </h2>
          </div>
        </div>

        <div className="mx-auto grid max-w-[1040px] grid-cols-2 items-start gap-x-[clamp(25px,5vw,86px)] gap-y-[74px] max-[850px]:gap-x-[30px] max-[850px]:gap-y-[54px] max-[600px]:max-w-[470px] max-[600px]:grid-cols-1 max-[600px]:gap-[44px]">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="featured" />
          ))}
        </div>
      </section>

      <section className="grid min-h-[100svh] w-full content-center bg-black px-[var(--gutter)] pt-[clamp(90px,10vw,144px)] pb-[clamp(104px,10vw,160px)] text-white min-[851px]:pt-[clamp(45px,5vw,72px)] min-[851px]:pb-[clamp(52px,5vw,80px)] max-[600px]:pt-[86px] max-[600px]:pb-[106px]">
        <div className="mx-auto w-full max-w-[1260px]">
          <div className="mb-[60px] flex items-end justify-between gap-[22px] max-[600px]:mb-[40px] max-[600px]:flex-col max-[600px]:items-start max-[600px]:gap-[17px]">
            <div>
              <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
                02 / НАПРАВЛЕНИЯ
              </span>
              <h2 className="mt-[17px] mb-0 text-[clamp(39px,4.8vw,72px)] font-normal leading-[1.01] tracking-[-0.07em] max-[600px]:text-[clamp(40px,10vw,55px)]">
                Направления работы
              </h2>
            </div>
          </div>

          <div className="mx-auto grid max-w-[1170px] grid-cols-3 gap-[clamp(25px,4vw,66px)] max-[850px]:gap-[23px] max-[600px]:max-w-[430px] max-[600px]:grid-cols-1 max-[600px]:gap-[44px]">
            {HOME_DIRECTIONS.map((dir) => (
              <Link
                aria-label={dir.ariaLabel}
                className="flex min-w-0 flex-col gap-0 transition-opacity duration-200 hover:opacity-72"
                href={dir.href}
                key={dir.href}
              >
                <span className="block aspect-[1.83/1] w-full flex-none overflow-hidden bg-[linear-gradient(100deg,#a73343_0%,#a3a3a4_45%,#f5f5f5_100%)] max-[600px]:aspect-[1.9/1]">
                  <Image
                    alt={dir.image.alt}
                    className="block h-full w-full object-cover"
                    decoding="async"
                    height={dir.image.height}
                    loading="lazy"
                    sizes="(max-width: 600px) 88vw, 30vw"
                    src={dir.image.src}
                    width={dir.image.width}
                  />
                </span>
                <span className="flex flex-col items-start gap-[9px] pt-[19px] max-[700px]:gap-[7px] max-[600px]:gap-[8px] max-[600px]:pt-[13px]">
                  <span className="text-[10px] leading-[1.3] tracking-[0.1em] text-[#a6a6a6]">
                    {dir.numeral}
                  </span>
                  <strong className="m-0 text-[clamp(18px,1.6vw,25px)] font-normal leading-[1.16] tracking-[-0.035em] text-white max-[600px]:text-[22px]">
                    {dir.title}
                  </strong>
                  <span className="block max-w-[34ch] text-[13px] leading-[1.5] tracking-[-0.01em] text-[#b8b8b8] max-[700px]:max-w-none max-[700px]:text-[12px]">
                    {dir.copy}
                  </span>
                  <span className="mt-[8px] text-[11px] leading-[1.4] text-[#bbb]">
                    Смотреть проекты ↗
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
