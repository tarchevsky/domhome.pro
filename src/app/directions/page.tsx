import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE_URL } from "@/data/projects";

export const metadata: Metadata = {
  title: "Проектирование интерьеров, росписи и мебель на заказ — ДОМЪ",
  description:
    "Три направления мастерской ДОМЪ: проектирование жилых интерьеров, создание монументально-декоративного искусства и авторской мебели.",
  alternates: { canonical: `${SITE_URL}/directions/` },
  openGraph: {
    url: `${SITE_URL}/directions/`,
    title: "Проектирование интерьеров, росписи и мебель на заказ — ДОМЪ",
    description:
      "Три направления мастерской ДОМЪ: проектирование жилых интерьеров, создание монументально-декоративного искусства и авторской мебели.",
    images: [
      {
        url: `${SITE_URL}/assets/social/direction-monumental-1536.jpg`,
        type: "image/jpeg",
        width: 1200,
        height: 630,
        alt: "Монументально-декоративное искусство — композиция с конями и фигурами",
      },
    ],
  },
  twitter: {
    title: "Проектирование интерьеров, росписи и мебель на заказ — ДОМЪ",
    description:
      "Три направления мастерской ДОМЪ: проектирование жилых интерьеров, создание монументально-декоративного искусства и авторской мебели.",
    images: [
      {
        url: `${SITE_URL}/assets/social/direction-monumental-1536.jpg`,
        alt: "Монументально-декоративное искусство — композиция с конями и фигурами",
      },
    ],
  },
};

const DIRECTIONS = [
  {
    id: "interiors",
    theme: "dark" as const,
    index: "01 / 03",
    title: "Проектирование интерьеров",
    image: {
      src: "/assets/images/direction-interiors-800.webp",
      srcSet:
        "/assets/images/direction-interiors-480.webp 480w, /assets/images/direction-interiors-800.webp 800w, /assets/images/direction-interiors-1280.webp 1280w, /assets/images/direction-interiors-1536.webp 1536w",
      width: 1536,
      height: 1086,
      alt: "Проектирование интерьеров — спальня с лаконичной архитектурой и светлой отделкой",
    },
    paragraphs: [
      "Мастерская разрабатывает частные и общественные интерьеры: от пространственной концепции и планировочных решений до архитектуры внутренней среды. В основе каждого проекта — соотношение функции, пропорций, света и характера пространства.",
      "В работу входит формирование целостного художественного образа интерьера, подбор материалов и согласование предметного наполнения. Архитектурные и декоративные решения рассматриваются как части единого замысла.",
    ],
    projectsHref: "/projects/#projects-interiors",
  },
  {
    id: "monumental",
    theme: "light" as const,
    index: "02 / 03",
    title: "Монументально-декоративное искусство",
    image: {
      src: "/assets/images/direction-monumental-800.webp",
      srcSet:
        "/assets/images/direction-monumental-480.webp 480w, /assets/images/direction-monumental-800.webp 800w, /assets/images/direction-monumental-1280.webp 1280w, /assets/images/direction-monumental-1536.webp 1536w",
      width: 1536,
      height: 1157,
      alt: "Монументально-декоративное искусство — композиция с конями и фигурами",
    },
    paragraphs: [
      "Мастерская создаёт произведения искусства, предназначенные для конкретного интерьера или архитектурного объекта. Это могут быть живописные и декоративные композиции, панно и росписи, включённые в пространство жилых и общественных зданий.",
      "Монументальное искусство может стать самостоятельным акцентом интерьера или поддержать архитектуру здания — подчеркнуть его масштаб, ритм и образ. Художественное решение разрабатывается с учётом назначения места, его пластики и окружающей среды.",
    ],
    projectsHref: "/projects/#projects-monumental",
  },
  {
    id: "furniture",
    theme: "dark" as const,
    index: "03 / 03",
    title: "Авторская мебель",
    image: {
      src: "/assets/images/direction-furniture-800.webp",
      srcSet:
        "/assets/images/direction-furniture-480.webp 480w, /assets/images/direction-furniture-800.webp 800w, /assets/images/direction-furniture-1280.webp 1280w, /assets/images/direction-furniture-1536.webp 1536w",
      width: 1536,
      height: 1185,
      alt: "Авторская мебель — стол, кресло и подставка",
    },
    paragraphs: [
      "Мастерская проектирует и создаёт авторскую мебель по индивидуальным эскизам. Предметы могут разрабатываться для конкретного интерьера или выступать самостоятельными художественными объектами, соединяющими практическую функцию и выразительную форму.",
      "Работа начинается с замысла и поиска пропорций, материалов и конструктивного решения. Особое внимание уделяется тому, как мебель взаимодействует с архитектурой пространства, его масштабом и общей художественной концепцией.",
    ],
    projectsHref: "/projects/#projects-furniture",
  },
];

export default function DirectionsPage() {
  return (
    <>
      <section className="wrap pt-[clamp(72px,7vw,118px)] pb-[clamp(50px,5vw,84px)] min-[851px]:pt-[clamp(36px,3.5vw,59px)] min-[851px]:pb-[clamp(25px,2.5vw,42px)] max-[850px]:pt-[44px] max-[600px]:pb-[46px]">
        <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
          ПРАКТИКА / 03 НАПРАВЛЕНИЯ
        </span>
        <h1 className="mt-[20px] mb-[36px] text-[clamp(65px,10vw,160px)] font-normal leading-[0.95] tracking-[-0.09em] max-[850px]:text-[clamp(70px,12vw,125px)] max-[600px]:mt-[20px] max-[600px]:mb-[28px] max-[600px]:text-[clamp(52px,12.4vw,78px)]">
          Направления
        </h1>
        <div className="flex items-end justify-between gap-[25px] pt-0">
          <p className="m-0 max-w-[650px] text-[clamp(17px,1.5vw,23px)] leading-[1.45] tracking-[-0.025em] max-[600px]:text-[17px]">
            Интерьеры, монументальное искусство и авторская мебель — три направления
            одной художественной практики.
          </p>
        </div>
      </section>

      {DIRECTIONS.map((dir) => (
        <section
          className={`min-h-[calc(100dvh-var(--header))] w-full scroll-mt-0 ${
            dir.theme === "dark" ? "bg-black text-white" : "bg-white text-black"
          }`}
          id={dir.id}
          key={dir.id}
        >
          <div className="wrap grid max-w-[1320px] grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-start gap-x-[clamp(42px,6vw,105px)] gap-y-0 pt-[clamp(70px,8vw,120px)] pb-[clamp(75px,8vw,130px)] min-[851px]:pt-[clamp(35px,4vw,60px)] min-[851px]:pb-[clamp(37.5px,4vw,65px)] max-[880px]:grid-cols-1 max-[880px]:gap-0 max-[600px]:pt-[68px] max-[600px]:pb-[74px]">
            <div className="col-span-full mb-[clamp(32px,4.6vw,66px)] flex flex-col gap-[18px] max-[880px]:mb-[30px] max-[600px]:mb-[25px] max-[600px]:gap-[14px]">
              <span className="text-[11px] font-medium uppercase leading-[1.5] tracking-[0.14em] text-[#999]">
                {dir.index}
              </span>
              <h2 className="m-0 max-w-[880px] text-[clamp(38px,5.1vw,80px)] font-normal leading-[1.03] tracking-[-0.06em] max-[600px]:text-[clamp(37px,9.7vw,54px)] max-[600px]:leading-[1.05]">
                {dir.title}
              </h2>
            </div>

            <div className="col-start-1 aspect-[1.76/1] w-full max-w-[710px] overflow-hidden max-[880px]:max-w-[800px] max-[600px]:aspect-[1.73/1]">
              <Image
                alt={dir.image.alt}
                className="block h-full w-full object-cover"
                decoding="async"
                height={dir.image.height}
                loading="lazy"
                sizes="(max-width: 900px) 90vw, 50vw"
                src={dir.image.src}
                width={dir.image.width}
              />
            </div>

            <div className="col-start-2 max-w-[550px] pt-0 max-[880px]:col-start-1 max-[880px]:max-w-[700px] max-[880px]:pt-[32px] max-[600px]:pt-[26px]">
              {dir.paragraphs.map((text) => (
                <p
                  className="mt-0 mb-[23px] text-[clamp(16px,1.45vw,20px)] font-normal leading-[1.57] tracking-[-0.015em] max-[600px]:mb-[17px] max-[600px]:text-[16px]"
                  key={text}
                >
                  {text}
                </p>
              ))}
              <Link
                className="mt-[21px] inline-flex items-center gap-[20px] text-[13px] tracking-[0.01em] transition-opacity duration-200 hover:opacity-60 max-[600px]:mt-[18px]"
                href={dir.projectsHref}
              >
                Смотреть проекты{" "}
                <span aria-hidden="true" className="text-[20px] leading-none">
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
