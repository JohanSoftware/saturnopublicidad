import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects, categories } from "@/data/projects";
import Button from "@/components/ui/Button";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ProjectsPreview() {
  // Una imagen representativa por categoría (la primera de cada grupo de 3).
  const featured = categories.map(
    (category) => projects.find((p) => p.category === category)!,
  );

  return (
    <section
      id="proyectos-preview"
      className="border-b border-white/10 bg-brand-black-soft py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <AnimatedSection>
              <span className="font-display text-sm font-semibold uppercase tracking-wider text-brand-yellow">
                Trabajos realizados
              </span>
            </AnimatedSection>
            <AnimatedSection delay={0.06}>
              <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl">
                Ideas que ya convertimos en productos
              </h2>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={0.1}>
            <Button href="/proyectos" variant="secondary" icon={ArrowUpRight}>
              Ver toda la galería
            </Button>
          </AnimatedSection>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5">
          {featured.map((project, index) => (
            <AnimatedSection
              key={project.id}
              as="article"
              delay={(index % 4) * 0.05}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10"
            >
              <Link
                href={`/proyectos?categoria=${encodeURIComponent(project.category)}`}
                className="block h-full w-full"
              >
                <Image
                  src={project.image}
                  alt={`Trabajo de ${project.category.toLowerCase()} realizado por Saturno Publicidad`}
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                  <span className="font-display text-sm font-semibold text-brand-white sm:text-base">
                    {project.category}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-black opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
