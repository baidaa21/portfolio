"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { kindLabel, projects } from "@/content/site";
import ProjectPanel from "./ProjectPanel";
import Arrow from "./Arrow";

const filters = [
  { key: "all", label: "All" },
  { key: "real", label: kindLabel.real },
  { key: "exploration", label: kindLabel.exploration },
] as const;

// Tabs only help when there is more than one kind of project to filter between.
const showFilters = new Set(projects.map((p) => p.kind)).size > 1;

export default function WorkGrid({ limit, showViewAll = true }: { limit?: number; showViewAll?: boolean }) {
  const [f, setF] = useState<(typeof filters)[number]["key"]>("all");

  const list = useMemo(() => {
    const base = f === "all" ? projects : projects.filter((p) => p.kind === f);
    return limit ? base.slice(0, limit) : base;
  }, [f, limit]);

  return (
    <>
      {showFilters && (
        <div className="filters" data-reveal>
          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {filters.map((x) => (
              <button
                key={x.key}
                role="tab"
                aria-selected={f === x.key}
                className={f === x.key ? "on" : ""}
                onClick={() => setF(x.key)}
              >
                {x.label}
                <sup>{x.key === "all" ? projects.length : projects.filter((p) => p.kind === x.key).length}</sup>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="work-stack" key={f}>
        {list.map((p, i) => (
          <ProjectPanel key={p.slug} p={p} i={i} total={projects.length} priority={i === 0} />
        ))}
      </div>

      {showViewAll && projects.length > list.length && (
        <div className="work-more" data-reveal>
          <Link href="/work" className="btn btn--dark btn--lg">
            See all {projects.length} projects <Arrow />
          </Link>
        </div>
      )}
    </>
  );
}
