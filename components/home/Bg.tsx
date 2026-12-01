import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { photoAlt, type Photo } from "@/config/images";
import type { Locale } from "@/lib/i18n/config";
import { getT } from "@/lib/i18n/messages";

type BgProps = {
  photo: Photo;
  className?: string;
  /**
   * The big banner photo at the top of a page. It is usually what PageSpeed measures as the
   * "Largest Contentful Paint", so the browser is told to fetch it first, before scripts.
   */
  priority?: boolean;
} & (
  | { decorative: true; locale?: Locale }
  /** Meaningful photos need the page language so the alt text (messages `images.<id>`) can be translated. */
  | { decorative?: false; locale: Locale }
);

/**
 * A photo drawn as a CSS background so a failed/blocked image URL falls back to a
 * dark gradient instead of a broken-image icon. Meaningful photos get role="img";
 * decorative ones pass `decorative`.
 */
export function Bg({ photo, className = "", decorative = false, priority = false, locale }: BgProps) {
  const label = decorative || !locale ? undefined : photoAlt(getT(locale), photo);
  if (priority) {
    // Adds <link rel="preload"> to the page head. With a small copy, the browser picks the
    // file that fits the screen, roughly matching the 700px CSS breakpoint in .photo--rsp
    // (home.css). "1500w" is on purpose: it makes phones up to 500px wide at 3x pick the small one.
    preload(photo.src, {
      as: "image",
      fetchPriority: "high",
      ...(photo.small ? { imageSrcSet: `${photo.small} 1500w, ${photo.src} 2400w`, imageSizes: "100vw" } : {}),
    });
  }
  // A photo with a small copy hands both addresses to CSS, which chooses one by screen width.
  const style = photo.small
    ? ({ ["--bg-sm" as string]: `url("${photo.small}")`, ["--bg" as string]: `url("${photo.src}")` } as CSSProperties)
    : { backgroundImage: `url("${photo.src}"), linear-gradient(135deg, #222c37, #10161d)` };
  return (
    <div
      className={`photo ${photo.small ? "photo--rsp " : ""}${className}`.trim()}
      role={decorative ? undefined : "img"}
      aria-label={label}
      aria-hidden={decorative ? true : undefined}
      style={style}
    />
  );
}
