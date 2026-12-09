"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryImage, GalleryLayout } from "@/data/projects";

interface ProjectGalleryProps {
  title: string;
  layout: GalleryLayout;
  images: GalleryImage[];
}

function getGalleryItemClass(layout: GalleryLayout, index: number): string {
  const n = index + 1;
  const base =
    "group relative block border-0 bg-[#080808] p-0 m-0 text-left leading-none overflow-hidden";

  if (layout === "linbistro") {
    if (n === 1) return `${base} col-span-full`;
    if (n === 2 || n === 3) return `${base} col-span-3 max-[650px]:col-span-full`;
    if (n === 4) {
      return `${base} col-start-2 col-end-6 w-full max-w-[640px] justify-self-center max-[650px]:col-span-full max-[650px]:w-[min(78%,420px)]`;
    }
  }

  if (layout === "beauty") {
    if (n === 1) return `${base} col-span-full`;
    if (n === 2) {
      return `${base} col-span-2 self-center max-[700px]:col-span-full max-[700px]:w-[min(77%,460px)] max-[700px]:justify-self-center`;
    }
    if (n === 3) return `${base} col-span-4 self-center max-[700px]:col-span-full`;
    if (n === 4 || n === 5) return `${base} col-span-3 max-[700px]:col-span-full`;
  }

  if (layout === "heracles") {
    if (n === 1) return `${base} col-span-full`;
    if (n === 2 || n === 4 || n === 5) {
      return `${base} col-span-3 max-[700px]:col-span-full max-[700px]:w-[min(88%,520px)] max-[700px]:justify-self-center`;
    }
    if (n === 3) return `${base} col-span-3 max-[700px]:col-span-full`;
    if (n === 9) return `${base} col-span-full`;
    return `${base} col-span-3 max-[700px]:col-span-full`;
  }

  if (layout === "koni") {
    if (n === 1) return `${base} col-span-full`;
    if (n === 2) {
      return `${base} col-start-2 col-end-6 w-[min(100%,760px)] justify-self-center max-[600px]:col-span-full max-[600px]:w-full`;
    }
  }

  if (layout === "egypt") {
    if (n === 1 || n === 8) return `${base} col-span-full max-[700px]:w-full`;
    return `${base} col-span-3 max-[700px]:col-span-full max-[700px]:w-full`;
  }

  if (layout === "furniture") {
    if (n === 1 || n === 6 || n === 10) {
      return `${base} col-span-full max-[700px]:justify-self-center max-[700px]:w-full`;
    }
    if (n === 2 || n === 4) {
      return `${base} col-span-3 max-[700px]:col-span-full max-[700px]:justify-self-center max-[700px]:w-[min(86%,480px)]`;
    }
    if (n === 3 || n === 5) {
      return `${base} col-span-3 max-[700px]:col-span-full max-[700px]:justify-self-center max-[700px]:w-full`;
    }
    if (n === 7 || n === 8 || n === 9) {
      return `${base} col-span-2 max-[700px]:col-span-full max-[700px]:justify-self-center max-[700px]:w-[min(86%,480px)]`;
    }
  }

  if (layout === "dosaaf") {
    if (n === 1 || n === 2 || n === 3) {
      return `${base} col-span-full w-full justify-self-stretch`;
    }
  }

  // Default authentic gallery layout
  if (n === 1 || n === 9) return `${base} col-span-full`;
  if (n === 2 || n === 3) return `${base} col-span-2 max-[650px]:col-span-1`;
  if (n === 4) return `${base} col-span-2 max-[650px]:col-span-full`;
  return `${base} col-span-3 max-[650px]:col-span-full`;
}

export function ProjectGallery({ title, layout, images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const isOpen = activeIndex !== null;

  const openLightbox = (index: number) => {
    lastFocusRef.current = document.activeElement as HTMLElement | null;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    lastFocusRef.current?.focus?.();
  }, []);

  const showRelative = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + images.length) % images.length;
      });
    },
    [images.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showRelative(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showRelative(1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeLightbox, showRelative]);

  const totalPadded = String(images.length).padStart(2, "0");
  const currentImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <section className="wrap max-w-[1150px]">
        <div className="grid grid-cols-6 items-start gap-[clamp(10px,1.5vw,20px)] max-[650px]:grid-cols-2 max-[650px]:gap-[10px]">
          {images.map((image, idx) => (
            <button
              aria-label={`Увеличить изображение ${idx + 1} проекта ${title}`}
              className={getGalleryItemClass(layout, idx)}
              key={image.fullSrc}
              onClick={() => openLightbox(idx)}
              type="button"
            >
              <Image
                alt={image.alt}
                className="block h-auto w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]"
                decoding="async"
                height={image.height}
                loading={idx === 0 ? "eager" : "lazy"}
                sizes="(max-width: 700px) 90vw, (max-width: 1250px) 85vw, 1150px"
                src={image.src}
                width={image.width}
              />
              <span
                aria-hidden="true"
                className="absolute top-[15px] right-[16px] grid h-[37px] w-[37px] translate-y-[5px] place-items-center bg-white text-[20px] text-[#111] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
              >
                ↗
              </span>
            </button>
          ))}
        </div>

        <div className="flex justify-between gap-[20px] pt-[15px] text-[10px] tracking-[0.1em] text-[#777] max-[600px]:text-[9px]">
          <span>01 — {totalPadded} / ГАЛЕРЕЯ</span>
          <span>Нажмите на изображение для просмотра</span>
        </div>
      </section>

      {isOpen && currentImage && activeIndex !== null && (
        <div
          aria-label="Просмотр изображений"
          aria-modal="true"
          className="fixed inset-0 z-[500] grid grid-cols-[90px_minmax(0,1fr)_90px] items-center gap-[14px] bg-[rgba(20,20,19,0.97)] px-[clamp(20px,3vw,58px)] pt-[65px] pb-[30px] text-white max-[850px]:grid-cols-[54px_minmax(0,1fr)_54px] max-[600px]:grid-cols-[35px_minmax(0,1fr)_35px] max-[600px]:gap-0 max-[600px]:px-[7px] max-[600px]:pt-[70px] max-[600px]:pb-[35px]"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeLightbox();
          }}
          onTouchEnd={(event) => {
            if (touchStartXRef.current === null) return;
            const dx = event.changedTouches[0].clientX - touchStartXRef.current;
            if (Math.abs(dx) > 45) showRelative(dx < 0 ? 1 : -1);
            touchStartXRef.current = null;
          }}
          onTouchStart={(event) => {
            touchStartXRef.current = event.changedTouches[0].clientX;
          }}
          role="dialog"
        >
          <button
            aria-label="Закрыть просмотр"
            className="absolute top-[20px] right-[clamp(20px,3vw,58px)] min-h-[48px] border-0 bg-transparent text-[13px] text-white transition-colors hover:text-[#c7ad95] max-[600px]:right-[18px]"
            onClick={closeLightbox}
            ref={closeBtnRef}
            type="button"
          >
            Закрыть ×
          </button>

          <button
            aria-label="Предыдущее изображение"
            className="min-h-[48px] border-0 bg-transparent text-[35px] text-white transition-colors hover:text-[#c7ad95] max-[600px]:text-[25px]"
            onClick={() => showRelative(-1)}
            type="button"
          >
            ←
          </button>

          <figure className="m-0 flex h-[calc(100vh-135px)] min-w-0 flex-col justify-center max-[600px]:h-[calc(100dvh-130px)]">
            <Image
              alt={`${title}, изображение ${activeIndex + 1} из ${images.length}`}
              className="max-h-[calc(100%-35px)] w-full object-contain"
              height={currentImage.height}
              src={currentImage.fullSrc}
              width={currentImage.width}
            />
            <figcaption className="flex justify-between gap-[10px] pt-[15px] text-[11px] tracking-[0.08em] text-[#d5d0c7] max-[600px]:text-[9px]">
              <span>{title}</span>
              <span>
                {String(activeIndex + 1).padStart(2, "0")} / {totalPadded}
              </span>
            </figcaption>
          </figure>

          <button
            aria-label="Следующее изображение"
            className="min-h-[48px] border-0 bg-transparent text-[35px] text-white transition-colors hover:text-[#c7ad95] max-[600px]:text-[25px]"
            onClick={() => showRelative(1)}
            type="button"
          >
            →
          </button>
        </div>
      )}
    </>
  );
}
