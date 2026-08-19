import { ArrowRight, MapPin, ShieldCheck, Images } from "lucide-react";
import { site } from "@/data/site";
import { projects, categories } from "@/data/projects";
import Button from "@/components/ui/Button";
import AnimatedSection from "@/components/ui/AnimatedSection";
import HeroCarousel from "@/components/home/HeroCarousel";

export default function HeroSection() {
  // Una foto representativa por categoría, para que el carrusel del Hero
  // muestre variedad de trabajos en lugar de una sola imagen fija.
  const heroSlides = categories
    .map((category) => projects.find((p) => p.category === category))
    .filter((p): p is (typeof projects)[number] => Boolean(p))
    .map((project) => ({
      image: project.image,
      alt: `${project.title} — trabajo de ${project.category.toLowerCase()} realizado por ${site.name}`,
    }));
  const sloganParts = site.slogan.split(",");
  const sloganLead = sloganParts.slice(0, -1).join(",") + ",";
  const sloganEmphasis = sloganParts[sloganParts.length - 1].trim();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-white/10 bg-brand-black"
    >
      {/* Textura de fondo sutil: líneas diagonales en la esquina superior */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #FFD400 0px, #FFD400 1.5px, transparent 1.5px, transparent 26px)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-8 lg:py-24">
        {/* Columna izquierda */}
        <div className="flex flex-col items-start">
          <AnimatedSection>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-brand-white/80">
              <MapPin className="h-3.5 w-3.5 text-brand-yellow" aria-hidden="true" />
              Publicidad y estampados en {site.city}
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.08}>
            <h1 className="mt-6 max-w-xl text-balance font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-brand-white sm:text-5xl lg:text-[3.4rem]">
              {sloganLead}{" "}
              <span className="text-brand-yellow">{sloganEmphasis}</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.16}>
            <p className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-brand-white/70">
              {site.shortDescription}
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.24} className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={site.whatsapp.url} external size="lg" icon={ArrowRight}>
              Solicitar cotización
            </Button>
            <Button href="/proyectos" variant="secondary" size="lg">
              Ver proyectos
            </Button>
          </AnimatedSection>

          <AnimatedSection
            delay={0.32}
            className="mt-14 grid w-full max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-8"
          >
            {site.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold text-brand-yellow sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-brand-white/55 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </AnimatedSection>
        </div>

        {/* Columna derecha: carrusel de trabajos */}
        <AnimatedSection direction="none" delay={0.15} className="relative">
          <HeroCarousel slides={heroSlides} />

          {/* Badge Bogotá */}
          <div className="absolute -left-3 top-6 flex items-center gap-2 rounded-2xl border border-white/10 bg-brand-black/90 px-4 py-3 shadow-lg backdrop-blur sm:-left-6">
            <MapPin className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-brand-white">
              {site.city}, {site.country}
            </span>
          </div>

          {/* Badge calidad */}
          <div className="absolute -bottom-4 right-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-brand-yellow px-4 py-3 shadow-lg sm:-right-6 sm:bottom-8">
            <ShieldCheck className="h-4 w-4 text-brand-black" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-brand-black">
              Calidad garantizada
            </span>
          </div>

          <div className="absolute -top-4 right-6 hidden items-center gap-2 rounded-2xl border border-white/10 bg-brand-black/90 px-3.5 py-2.5 shadow-lg backdrop-blur sm:flex">
            <Images className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
            <span className="font-display text-xs font-semibold text-brand-white/90">
              + {/* {projects.length} */} 100 trabajos
            </span>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
