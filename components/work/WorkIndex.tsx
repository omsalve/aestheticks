"use client";

import { useEffect, useState } from "react";
import { PROJECTS, SERVICES, countFor, type Service } from "@/lib/projects";
import { WorkRows } from "../WorkRows";

type Filter = Service | "all";
const FILTERS: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...SERVICES];
const isFilter = (v: string | null): v is Filter => !!v && FILTERS.some((f) => f.id === v);

/* One filter system (service), synced to ?service= without a navigation. The server renders
   "All"; a shared link applies its filter after hydration. */
export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    const read = () => {
      const v = new URLSearchParams(window.location.search).get("service");
      setFilter(isFilter(v) ? v : "all");
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = new URL(window.location.href);
    if (f === "all") url.searchParams.delete("service");
    else url.searchParams.set("service", f);
    window.history.replaceState(window.history.state, "", url);
  };

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const btns = Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button"));
    const i = btns.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    e.preventDefault();
    btns[(i + (e.key === "ArrowRight" ? 1 : btns.length - 1)) % btns.length].focus();
  };

  const list = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.services.includes(filter));
  const label = FILTERS.find((f) => f.id === filter)!.label;

  return (
    <>
      <div className="filters">
        <div className="filters__inner wrap">
          <div className="filters__row" role="group" aria-label="Filter work by service" onKeyDown={onKey}>
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="chip"
                aria-pressed={filter === f.id}
                onClick={() => choose(f.id)}
              >
                {f.label} <span className="mono chip__n">{String(countFor(f.id)).padStart(2, "0")}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {list.length} {filter === "all" ? "projects" : `${label.toLowerCase()} projects`}
      </p>
      <div className="wrap work-grid" key={filter}>
        <WorkRows projects={list} preloadFirst={filter === "all"} reveal={false} />
      </div>
    </>
  );
}
