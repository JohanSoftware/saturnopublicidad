import {
  MessageCircleMore,
  PencilRuler,
  Sparkles,
  Factory,
  PackageCheck,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const steps = [
  {
    icon: MessageCircleMore,
    title: "Cuéntanos tu idea",
    description:
      "Nos escribes por WhatsApp y nos cuentas qué necesitas: producto, cantidad y para qué es.",
  },
  {
    icon: PencilRuler,
    title: "Diseñamos tu propuesta",
    description:
      "Preparamos una propuesta de diseño acorde a tu marca, estilo o evento.",
  },
  {
    icon: Sparkles,
    title: "Personalizamos tu producto",
    description:
      "Ajustamos colores, tamaños y acabados hasta que el resultado sea el que esperas.",
  },
  {
    icon: Factory,
    title: "Producción",
    description:
      "Fabricamos y estampamos cada pieza cuidando el detalle y la calidad del acabado.",
  },
  {
    icon: PackageCheck,
    title: "Entrega",
    description:
      "Te entregamos tu pedido listo, en el tiempo acordado contigo.",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="proceso"
      className="border-b border-white/10 bg-brand-black-soft py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection>
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Cómo trabajamos
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.06}>
            <h2 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl">
              Tu idea, paso a paso
            </h2>
          </AnimatedSection>
        </div>

        {/* Mobile: timeline vertical */}
        <ol className="mt-14 flex flex-col gap-8 lg:hidden">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <AnimatedSection
                key={step.title}
                as="li"
                delay={index * 0.06}
                className="relative flex gap-5 pl-1"
              >
                <div className="flex flex-col items-center">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand-yellow/40 bg-brand-black font-display text-sm font-bold text-brand-yellow">
                    {index + 1}
                  </span>
                  {index < steps.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-white/10" aria-hidden="true" />
                  )}
                </div>
                <div className="pb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-brand-yellow" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-brand-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-brand-white/60">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </ol>

        {/* Desktop: timeline horizontal */}
        <ol className="relative mt-16 hidden grid-cols-5 gap-6 lg:grid">
          <div
            className="absolute left-0 right-0 top-[22px] h-px bg-white/10"
            aria-hidden="true"
          />
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <AnimatedSection
                key={step.title}
                as="li"
                delay={index * 0.08}
                className="relative flex flex-col items-start"
              >
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-brand-yellow/40 bg-brand-black-soft font-display text-sm font-bold text-brand-yellow">
                  {index + 1}
                </span>
                <Icon
                  className="mt-5 h-5 w-5 text-brand-yellow"
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-display text-base font-semibold text-brand-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-white/60">
                  {step.description}
                </p>
              </AnimatedSection>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
