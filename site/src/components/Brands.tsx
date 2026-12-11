import Link from "next/link";
import { site } from "@/content/site";
import Arrow from "./Arrow";

/** Wall of brand names Ubair has worked with, ending in an invitation to be the next one. */
export default function Brands() {
  return (
    <ul className="brands">
      {site.brands.map((b, i) => (
        <li key={b} data-reveal style={{ "--d": `${(i % 5) * 60}ms` } as React.CSSProperties}>
          <span>{b}</span>
        </li>
      ))}
      <li className="brands-next" data-reveal>
        <Link href="/contact">
          Your brand next? <Arrow />
        </Link>
      </li>
    </ul>
  );
}
