"use client";

import { useState } from "react";
import { copy, projects, type ProfessionalLocale } from "@/professional/data/localized";
import { Button } from "@/professional/components/ui/Button";

type Filter = keyof (typeof copy)["en"]["filters"];

export function ProjectGallery({ locale }: { locale: ProfessionalLocale }) {
  const [filter, setFilter] = useState<Filter>("featured");
  const t = copy[locale];
  const filters = ["featured", "system", "api", "all"] as const;
  const selected = projects.filter((project) => filter === "all" || (filter === "featured" ? project.featured : project.category === filter));

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={t.portfolio}>
        {filters.map((id) => (
          <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}
            className={`rounded-full border px-4 py-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors ${filter === id ? "border-accent bg-accent/15 text-ink" : "border-line text-muted hover:border-accent/50 hover:text-ink"}`}>
            {t.filters[id]}
          </button>
        ))}
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2" aria-live="polite">
        {selected.map((project) => (
          <li key={project.id} className="min-w-0">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors hover:border-accent/55">
              <div className="border-b border-line bg-surface-alt p-5">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-cyan uppercase">{t.category[project.category]}</p>
                <h3 className="font-display mt-2 text-[1.45rem] font-semibold tracking-[-0.02em] text-ink">{project.title[locale]}</h3>
                {project.role && <p className="mt-2 text-[13px] text-muted">{project.role[locale]}</p>}
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[15px] leading-relaxed text-muted">{project.description[locale]}</p>
                <ul className="mt-4 flex flex-wrap gap-2">{project.tech.map((tech) => <li key={tech} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">{tech}</li>)}</ul>
                {project.registration && <p className="mt-4 text-[13px] text-cyan">INPI · {project.registration}</p>}
                {project.url && <Button href={project.url} external variant="secondary" className="mt-5 w-fit">{t.projectLink}</Button>}
              </div>
            </article>
          </li>
        ))}
      </ul>
      {!selected.length && <p className="mt-6 text-muted">{t.noProjects}</p>}
    </>
  );
}
