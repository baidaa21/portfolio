import Image from "next/image";
import { site } from "@/content/site";

export default function Portrait() {
  if (site.portrait) {
    return (
      <div className="portrait portrait--img">
        <Image src={site.portrait} alt={`${site.fullName}, ${site.role}`} fill priority sizes="(max-width: 760px) 80vw, 460px" />
      </div>
    );
  }
  // Placeholder bust until the real cutout photo is added (site.portrait)
  return (
    <div className="portrait portrait--ph" aria-label="Portrait placeholder">
      <svg viewBox="0 0 400 420" aria-hidden>
        <defs>
          <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3a3a" />
            <stop offset="1" stopColor="#151515" />
          </linearGradient>
          <linearGradient id="pf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#d9d4cc" />
            <stop offset="1" stopColor="#b8b1a6" />
          </linearGradient>
        </defs>
        <path d="M60 420c6-78 54-118 140-118s134 40 140 118z" fill="url(#pg)" />
        <rect x="170" y="230" width="60" height="70" rx="22" fill="url(#pf)" />
        <ellipse cx="200" cy="170" rx="74" ry="90" fill="url(#pf)" />
        <path d="M126 160c-4-62 34-98 78-98 46 0 76 30 72 92-10-30-34-44-74-44s-62 18-76 50z" fill="#1b1b1b" />
      </svg>
      <span className="portrait-note">Your photo here</span>
    </div>
  );
}
