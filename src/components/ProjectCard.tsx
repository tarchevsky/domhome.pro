import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  variant: "featured" | "catalog";
}

export function ProjectCard({ project, variant }: ProjectCardProps) {
  const isFeatured = variant === "featured";
  const indexLabel = isFeatured ? project.featuredIndex ?? project.cardIndex : project.cardIndex;
  const descId = isFeatured ? `featured-description-${project.slug}` : undefined;
  const sizes = isFeatured
    ? "(max-width: 600px) 88vw, (max-width: 1100px) 43vw, 520px"
    : "(max-width: 600px) 88vw, (max-width: 850px) 42vw, 32vw";

  return (
    <Link
      aria-describedby={descId}
      aria-label={`Открыть проект: ${project.name}`}
      className="group relative block min-w-0"
      href={`/projects/${project.slug}`}
    >
      <div
        className={`relative block w-full overflow-hidden bg-[linear-gradient(100deg,#a73343_0%,#a3a3a4_45%,#f5f5f5_100%)] ${
          isFeatured
            ? "aspect-[1.83/1] max-[600px]:aspect-[1.9/1]"
            : "aspect-[1.78/1] max-[600px]:aspect-[1.9/1]"
        }`}
      >
        <Image
          alt={project.cardImage.alt}
          className="block h-full w-full object-cover transition-[transform,filter] duration-[800ms,600ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:saturate-[1.12]"
          decoding="async"
          height={project.cardImage.height}
          loading="lazy"
          sizes={sizes}
          src={project.cardImage.src}
          width={project.cardImage.width}
        />
        <span
          aria-hidden="true"
          className="absolute top-[10px] right-[10px] grid h-[28px] w-[28px] place-items-center bg-white text-[16px] text-[#111] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          ↗
        </span>
      </div>

      <div className={isFeatured ? "pt-[15px] max-[600px]:pt-[13px]" : "pt-[12px]"}>
        <div className="flex flex-row items-start justify-between gap-[12px]">
          <span
            className={
              isFeatured
                ? "text-[clamp(16px,1.3vw,20px)] font-normal leading-[1.23] tracking-[-0.025em] max-[600px]:text-[18px]"
                : "text-[clamp(16px,1.15vw,20px)] font-normal leading-[1.18] tracking-[-0.025em] max-[600px]:text-[17px]"
            }
          >
            {project.name}
          </span>
          <span className="shrink-0 pt-[4px] text-[10px] text-[#999]">{indexLabel}</span>
        </div>

        {isFeatured && project.featuredDescription && (
          <p
            className="mt-[8px] mb-0 text-[clamp(13px,1.1vw,15px)] leading-[1.4] text-[#404040]"
            id={descId}
          >
            {project.featuredDescription}
          </p>
        )}

        <div
          className={`flex flex-row flex-wrap text-[10px] uppercase leading-[1.4] tracking-[0.075em] max-[600px]:text-[9px] ${
            isFeatured ? "mt-[8px] gap-[8px_18px] text-[#666]" : "mt-[9px] gap-[6px_15px] text-[#777]"
          }`}
        >
          {project.tags.map((tag) => (
            <span className="inline-flex" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
