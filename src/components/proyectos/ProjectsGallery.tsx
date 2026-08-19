"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { projects, categories, type ProjectCategory } from "@/data/projects";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";
import AnimatedSection from "@/components/ui/AnimatedSection";

type Filter = "Todos" | ProjectCategory;

export default function ProjectsGallery() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("categoria");
  const initialFilter: Filter =
    paramCategory && (categories as string[]).includes(paramCategory)
      ? (paramCategory as ProjectCategory)
      : "Todos";

  const [filter, setFilter] = useState<Filter>(initialFilter);

  const filtered = useMemo(
    () =>
      filter === "Todos"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  const filters: Filter[] = ["Todos", ...categories];

  return (
    <div>
      {/* Filtros con scroll horizontal controlado en mobile */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 font-display text-sm font-medium transition-colors",
              filter === item
                ? "border-brand-yellow bg-brand-yellow text-brand-black"
                : "border-white/15 bg-transparent text-brand-white/75 hover:border-brand-yellow/50 hover:text-brand-yellow",
            )}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="mt-6 text-center text-sm text-brand-white/50">
        {filtered.length}{" "}
        {filtered.length === 1 ? "proyecto encontrado" : "proyectos encontrados"}
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {filtered.map((project, index) => (
          <AnimatedSection
            key={project.id}
            as="article"
            delay={(index % 8) * 0.04}
            className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-brand-black-soft"
          >
            <Image
              src={project.image}
              alt={`${project.title} — ${site.name}`}
              fill
              sizes="(min-width: 1024px) 300px, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-transparent" />

            <span className="absolute left-4 top-4 rounded-full bg-brand-yellow px-3 py-1 font-display text-xs font-semibold text-brand-black">
              {project.category}
            </span>

            {/* Overlay: visible siempre en mobile (usable sin hover), y en
                hover en desktop; nunca pegado al borde. */}
            <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100">
              <div>
                <p className="font-display text-sm font-semibold leading-snug text-brand-white sm:text-base">
                  {project.title}
                </p>
              </div>
              <a
                href={site.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Cotizar ${project.title} por WhatsApp`}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-black"
              >
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-16 text-center text-brand-white/60">
          No encontramos proyectos en esta categoría todavía.
        </p>
      )}
    </div>
  );
}
