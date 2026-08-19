import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/data/site";
import ProjectsGallery from "@/components/proyectos/ProjectsGallery";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Explora camisetas, gorras, esferos, avisos y demás productos personalizados que hemos creado para empresas y clientes particulares en Bogotá.",
};

export default function ProyectosPage() {
  return (
    <section className="border-b border-white/10 bg-brand-black py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection>
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Galería
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.06}>
            <h1 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl lg:text-5xl">
              Proyectos realizados por {site.name}
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <p className="mt-4 text-balance text-brand-white/65">
              Filtra por categoría y descubre productos personalizados que
              hemos creado para empresas, emprendimientos y clientes
              particulares.
            </p>
          </AnimatedSection>
        </div>

        <div className="mt-12">
          <Suspense fallback={null}>
            <ProjectsGallery />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
