import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import {
  getProjectsByCategory,
  PROJECTS,
  SITE_URL,
  type ProjectCategory,
} from "@/data/projects";

export const metadata: Metadata = {
  title: "Портфолио ДОМЪ — дизайн интерьеров, росписи и авторская мебель",
  description:
    "Избранные проекты мастерской Юрия Козловского: квартиры и общественные интерьеры, монументальная живопись, муралы и мебель на заказ.",
  alternates: { canonical: `${SITE_URL}/projects/` },
  openGraph: {
    url: `${SITE_URL}/projects/`,
    title: "Портфолио ДОМЪ — дизайн интерьеров, росписи и авторская мебель",
    description:
      "Избранные проекты мастерской Юрия Козловского: квартиры и общественные интерьеры, монументальная живопись, муралы и мебель на заказ.",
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
    title: "Портфолио ДОМЪ — дизайн интерьеров, росписи и авторская мебель",
    description:
      "Избранные проекты мастерской Юрия Козловского: квартиры и общественные интерьеры, монументальная живопись, муралы и мебель на заказ.",
    images: [
      {
        url: `${SITE_URL}/assets/social/apartment-design-1-1536.jpg`,
        alt: "Фотография 1 — Проектирование квартир",
      },
    ],
  },
};

const CATEGORIES: { id: ProjectCategory; anchor: string; title: string }[] = [
  { id: "interiors", anchor: "projects-interiors", title: "Интерьеры" },
  { id: "monumental", anchor: "projects-monumental", title: "Искусство" },
  { id: "furniture", anchor: "projects-furniture", title: "Мебель" },
];

export default function ProjectsPage() {
  return (
    <>
      <section className="wrap pt-[clamp(72px,7vw,118px)] pb-[clamp(34px,4vw,60px)] min-[851px]:pt-[clamp(36px,3.5vw,59px)] min-[851px]:pb-[clamp(17px,2vw,30px)] max-[850px]:pt-[44px] max-[700px]:pb-[34px]">
        <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
          ПОРТФОЛИО / {PROJECTS.length} ПРОЕКТОВ
        </span>
        <h1 className="mt-[20px] mb-[36px] text-[clamp(65px,10vw,160px)] font-normal leading-[0.95] tracking-[-0.09em] max-[850px]:text-[clamp(70px,12vw,125px)] max-[600px]:mt-[20px] max-[600px]:mb-[28px] max-[600px]:text-[clamp(52px,12.4vw,78px)]">
          Проекты
        </h1>
        <div className="flex items-end justify-between gap-[25px] pt-0">
          <p className="m-0 max-w-[650px] text-[clamp(17px,1.5vw,23px)] leading-[1.45] tracking-[-0.025em] max-[600px]:text-[17px]">
            Избранные работы в трёх направлениях: интерьеры, монументальное искусство
            и авторская мебель.
          </p>
        </div>
      </section>

      <div className="wrap pb-[clamp(25px,3vw,44px)] min-[851px]:pb-[clamp(12.5px,1.5vw,22px)] max-[700px]:pb-[24px]">
        {CATEGORIES.map((category, idx) => {
          const items = getProjectsByCategory(category.id);
          return (
            <section
              aria-labelledby={`${category.anchor}-title`}
              className={`mx-auto max-w-[1240px]${idx > 0 ? " mt-[clamp(44px,5vw,72px)]" : ""}`}
              id={category.anchor}
              key={category.id}
            >
              <div className="mb-[clamp(22px,2.5vw,34px)] flex items-baseline justify-between gap-[16px] border-b border-[#bcbcbc] pb-[10px]">
                <h2
                  className="m-0 text-[clamp(22px,2.35vw,33px)] font-normal leading-[1.12] tracking-[-0.035em]"
                  id={`${category.anchor}-title`}
                >
                  {category.title}
                </h2>
              </div>

              <div className="mx-auto grid max-w-[1240px] grid-cols-3 items-start gap-x-[30px] gap-y-[60px] max-[850px]:grid-cols-2 max-[600px]:max-w-[470px] max-[600px]:grid-cols-1 max-[600px]:gap-[47px]">
                {items.map((project) => (
                  <ProjectCard key={project.slug} project={project} variant="catalog" />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
