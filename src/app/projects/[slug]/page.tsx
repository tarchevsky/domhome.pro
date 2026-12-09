import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectGallery } from "@/components/ProjectGallery";
import { getProjectBySlug, PROJECTS, SITE_URL } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const url = `${SITE_URL}/projects/${project.slug}/`;
  const imageUrl = `${SITE_URL}${project.ogImage}`;

  return {
    title: project.metaTitle,
    description: project.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      url,
      title: project.metaTitle,
      description: project.metaDescription,
      images: [
        {
          url: imageUrl,
          type: "image/jpeg",
          width: 1200,
          height: 630,
          alt: project.ogAlt,
        },
      ],
    },
    twitter: {
      title: project.metaTitle,
      description: project.metaDescription,
      images: [{ url: imageUrl, alt: project.ogAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Проекты",
        item: `${SITE_URL}/projects/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: project.categoryLabel,
        item: `${SITE_URL}${project.categoryHref}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: `${SITE_URL}/projects/${project.slug}/`,
      },
    ],
  };

  return (
    <div className="flow-root">
      <script
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
        type="application/ld+json"
      />

      <section className="wrap pt-[clamp(55px,7vw,110px)] pb-[24px] min-[851px]:pt-[clamp(27.5px,3.5vw,55px)] min-[851px]:pb-[18px] max-[600px]:pt-[32px]">
        <nav
          aria-label="Хлебные крошки"
          className="mb-[55px] flex items-center gap-[12px] text-[12px] text-[#777] min-[851px]:mb-[28px] max-[600px]:mb-[35px]"
        >
          <Link className="transition-colors hover:text-[#080808]" href="/projects">
            Проекты
          </Link>
          <span>/</span>
          <Link
            className="transition-colors hover:text-[#080808]"
            href={project.categoryHref}
          >
            {project.categoryLabel}
          </Link>
        </nav>

        <div className="flex items-end justify-between gap-[20px] max-[600px]:block">
          <div>
            <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em]">
              {project.positionLabel}
            </span>
            <h1 className="mt-[18px] mb-[21px] max-w-[1000px] text-[clamp(48px,6.6vw,104px)] font-normal leading-[1.03] tracking-[-0.07em] max-[850px]:text-[clamp(51px,8vw,84px)] max-[600px]:mt-[17px] max-[600px]:mb-[24px] max-[600px]:text-[clamp(42px,10.5vw,64px)]">
              {project.name}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap gap-[10px]">
          {project.tags.map((tag) => (
            <span
              className="inline-flex min-h-[30px] items-center bg-[#f0f0f0] px-[12px] py-[8px] text-[10px] uppercase tracking-[0.075em] text-[#111] max-[600px]:px-[10px] max-[600px]:py-[7px] max-[600px]:text-[9px]"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          className="mt-[14px] inline-flex whitespace-nowrap p-0 text-[12px]"
          href="/projects"
        >
          ← Все проекты
        </Link>

        {project.projectDescription && (
          <p className="mt-[24px] mb-0 max-w-[890px] text-[clamp(15px,1.38vw,19px)] leading-[1.5] tracking-[-0.016em] text-[#343434] max-[600px]:mt-[20px] max-[600px]:text-[15px] max-[600px]:leading-[1.48]">
            {project.projectDescription}
          </p>
        )}
      </section>

      <ProjectGallery
        images={project.images}
        layout={project.galleryLayout}
        title={project.name}
      />

      <section className="wrap mt-[62px] mb-[clamp(28px,3vw,40px)] grid grid-cols-2 gap-[44px] min-[851px]:mt-[31px] min-[851px]:mb-[clamp(14px,1.5vw,20px)] max-[700px]:mt-[52px] max-[700px]:mb-[24px] max-[600px]:gap-[16px]">
        <Link
          className="group flex min-h-[54px] flex-row items-center gap-0 max-[600px]:min-h-[48px]"
          href={`/projects/${project.prevSlug}`}
        >
          <span className="text-[12px] font-medium uppercase leading-[1.4] tracking-[0.085em] transition-opacity duration-200 group-hover:opacity-55 max-[600px]:text-[10px] max-[600px]:tracking-[0.055em]">
            ← ПРЕДЫДУЩИЙ ПРОЕКТ
          </span>
        </Link>
        <Link
          className="group flex min-h-[54px] flex-row items-center justify-end gap-0 text-right max-[600px]:min-h-[48px]"
          href={`/projects/${project.nextSlug}`}
        >
          <span className="text-[12px] font-medium uppercase leading-[1.4] tracking-[0.085em] transition-opacity duration-200 group-hover:opacity-55 max-[600px]:text-[10px] max-[600px]:tracking-[0.055em]">
            СЛЕДУЮЩИЙ ПРОЕКТ →
          </span>
        </Link>
      </section>
    </div>
  );
}
