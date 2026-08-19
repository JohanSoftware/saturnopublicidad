import { services } from "@/data/services";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      className="border-b border-white/10 bg-brand-black py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection>
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Lo que hacemos
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.06}>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl">
              Servicios de publicidad y estampado
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <p className="mt-4 text-balance text-brand-white/65">
              Desde una camiseta para tu emprendimiento hasta la dotación
              completa de tu empresa: encontramos la forma de imprimir tu
              marca donde la necesites.
            </p>
          </AnimatedSection>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedSection
                key={service.id}
                as="article"
                delay={(index % 4) * 0.06}
                className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-brand-black-soft p-6 transition-colors hover:border-brand-yellow/40"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-yellow/10 text-brand-yellow transition-colors group-hover:bg-brand-yellow group-hover:text-brand-black">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-brand-white">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-white/60">
                    {service.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
