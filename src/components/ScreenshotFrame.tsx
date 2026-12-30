import type { CSSProperties } from "react";
import type { ProjectImage } from "@/content/site";

type ScreenshotFrameProps = {
  image: ProjectImage;
  /** Proyecto dueño de la captura: decide el gradiente del panel. */
  slug: string;
  caption?: string;
  /** Origen del encuadre dentro de la captura, en píxeles de la imagen. */
  x?: number;
  y?: number;
  /** La captura sale por la izquierda en vez de por la derecha. */
  flip?: boolean;
  /**
   * Escala y alto del encuadre por breakpoint: `[--k:0.62] [--h:260px]`. La
   * captura va a escala legible y se corta en el borde, no se encoge entera.
   */
  className: string;
};

/**
 * <picture> nativo en vez de next/image: las capturas son locales, estáticas y
 * viven bajo el pliegue; lazy + width/height explícitos evitan CLS sin traer el
 * optimizador en runtime. Los derivados AVIF/WebP los emite `pnpm images`.
 */
export function ScreenshotFrame({
  image,
  slug,
  caption,
  x = 0,
  y = 0,
  flip = false,
  className,
}: ScreenshotFrameProps) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div
        className={`overflow-hidden rounded-[20px] pt-(--pad) [--pad:28px] md:rounded-3xl xl:[--pad:56px] ${flip ? "xl:pr-(--pad) max-xl:pl-(--pad)" : "pl-(--pad)"}`}
        style={{ background: `var(--panel-${slug})` }}
      >
        <picture
          className={`block h-(--h) overflow-hidden ${flip ? "rounded-tl-xl xl:rounded-tl-none xl:rounded-tr-xl" : "rounded-tl-xl"}`}
        >
          {image.avif ? <source srcSet={image.avif} type="image/avif" /> : null}
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading="lazy"
            decoding="async"
            className="h-auto max-w-none"
            style={
              {
                width: `calc(var(--k) * ${image.width}px)`,
                marginLeft: `calc(var(--k) * ${-x}px)`,
                marginTop: `calc(var(--k) * ${-y}px)`,
              } as CSSProperties
            }
          />
        </picture>
      </div>
      {caption ? (
        <figcaption className="mt-4 text-caption text-muted">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
