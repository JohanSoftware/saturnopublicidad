import {
  BadgeCheck,
  Headset,
  Layers,
  Building2,
  PenTool,
  Clock,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Calidad garantizada",
    description:
      "Materiales y acabados pensados para que tu producto se vea igual de bien el día uno que después de mucho uso.",
  },
  {
    icon: Headset,
    title: "Atención personalizada",
    description:
      "Hablas directamente con nosotros por WhatsApp: sin filas de atención ni respuestas automáticas.",
  },
  {
    icon: Layers,
    title: "Variedad de productos",
    description:
      "Camisetas, gorras, esferos, avisos y más: resolvemos distintas necesidades de publicidad en un solo lugar.",
  },
  {
    icon: Building2,
    title: "Soluciones para empresas",
    description:
      "Dotación, material corporativo y piezas publicitarias pensadas para volúmenes y tiempos de empresa.",
  },
  {
    icon: PenTool,
    title: "Diseño a tu medida",
    description:
      "Te ayudamos a llevar tu idea, logo o boceto a un producto final que representa tu marca.",
  },
  {
    icon: Clock,
    title: "Compromiso y puntualidad",
    description:
      "Cumplimos los tiempos que acordamos contigo, para que tu evento o entrega nunca se atrase por nosotros.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="border-b border-white/10 bg-brand-black py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection>
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Por qué elegirnos
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.06}>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl">
              Razones para confiar en nosotros
            </h2>
          </AnimatedSection>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <AnimatedSection
                key={reason.title}
                as="article"
                delay={(index % 3) * 0.07}
                className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-brand-black-soft p-6"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-brand-yellow">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-brand-white">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-white/60">
                    {reason.description}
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
