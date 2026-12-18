"use client";

import { useCallback, useEffect, useState } from "react";
import type { ProjectMedia } from "@/data/projects";
import { asset } from "@/lib/paths";

export function MediaGallery({ media }: { media: ProjectMedia[] }) {
  const images = media.filter((item) => item.type === "image");
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (direction: number) => {
      setActive((current) => {
        if (current === null) return current;
        return (current + direction + images.length) % images.length;
      });
    },
    [images.length],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, close, step]);

  if (media.length === 0) return null;

  return (
    <>
      <div className="media-grid">
        {media.map((item, index) => {
          if (item.type === "embed") {
            return (
              <figure className="media-item media-item--video" key={item.src}>
                <div className="media-embed">
                  <iframe
                    src={item.src}
                    title={item.title}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                {item.caption ? <figcaption>{item.caption}</figcaption> : null}
              </figure>
            );
          }

          if (item.type === "video") {
            return (
              <figure className="media-item media-item--video" key={item.src}>
                <video
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={item.alt}
                  poster={item.poster ? asset(item.poster) : undefined}
                >
                  <source src={asset(item.src)} />
                  {item.alt}
                </video>
                {item.caption ? <figcaption>{item.caption}</figcaption> : null}
              </figure>
            );
          }

          const imageIndex = images.indexOf(item);
          return (
            <figure className="media-item" key={item.src}>
              <button
                type="button"
                className="media-image-button"
                onClick={() => setActive(imageIndex)}
                aria-label={`Open image: ${item.alt}`}
              >
                <img
                  src={asset(item.src)}
                  alt={item.alt}
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
                <span className="media-zoom" aria-hidden="true">
                  ↗
                </span>
              </button>
              {item.caption ? <figcaption>{item.caption}</figcaption> : null}
            </figure>
          );
        })}
      </div>

      {active !== null && images[active] ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Project media viewer"
          onClick={close}
        >
          <button
            className="lightbox-close"
            type="button"
            onClick={close}
            aria-label="Close image viewer"
          >
            Close
          </button>
          {images.length > 1 ? (
            <button
              className="lightbox-nav lightbox-nav--prev"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(-1);
              }}
              aria-label="Previous image"
            >
              ←
            </button>
          ) : null}
          <figure
            className="lightbox-figure"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={asset(images[active].src)}
              alt={images[active].alt}
              decoding="async"
            />
            {images[active].caption ? (
              <figcaption>{images[active].caption}</figcaption>
            ) : null}
          </figure>
          {images.length > 1 ? (
            <button
              className="lightbox-nav lightbox-nav--next"
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                step(1);
              }}
              aria-label="Next image"
            >
              →
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
