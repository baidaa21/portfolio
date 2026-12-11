import type { Media } from "@/content/site";
import { imageSize } from "@/lib/imageSize";

/** One piece of case-study media: image, video, or a tall page screenshot that scrolls on hover. */
export default function MediaItem({ m, alt, className = "" }: { m: Media; alt: string; className?: string }) {
  const dims = imageSize(m.video ? m.poster ?? "" : m.src);
  return (
    <figure className={`media ${m.scroll ? "media--scroll" : ""} ${m.video ? "media--video" : ""} ${className}`} data-reveal>
      {m.video ? (
        <video src={m.src} poster={m.poster} controls playsInline preload="none" loop aria-label={alt} {...dims} />
      ) : m.scroll ? (
        <div className="scroll-frame" tabIndex={0} aria-label={`${alt}, full page preview`}>
          <img src={m.src} alt={alt} loading="lazy" decoding="async" {...dims} />
        </div>
      ) : (
        <img src={m.src} alt={alt} loading="lazy" decoding="async" {...dims} />
      )}
      {m.caption && <figcaption>{m.caption}</figcaption>}
    </figure>
  );
}
