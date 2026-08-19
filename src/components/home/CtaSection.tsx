import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-brand-black py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #FFD400 0px, #FFD400 1.5px, transparent 1.5px, transparent 26px)",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <AnimatedSection>
          <h2 className="text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl lg:text-5xl">
            ¿Tienes una idea?
            <br />
            <span className="text-brand-yellow">Hagámosla realidad.</span>
          </h2>
        </AnimatedSection>
        <AnimatedSection delay={0.08}>
          <p className="mx-auto mt-5 max-w-xl text-balance text-brand-white/65">
            Cuéntanos qué necesitas y recibe atención personalizada.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.16} className="mt-9">
          <a
            href={site.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-7 py-4 font-display text-base font-semibold text-brand-black transition-all hover:bg-brand-yellow-dim hover:shadow-[0_8px_24px_-8px_rgba(255,212,0,0.55)] active:scale-[0.98]"
          >
            <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            Hablar por WhatsApp
          </a>
        </AnimatedSection>
        <AnimatedSection delay={0.22}>
          <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-1 text-sm text-brand-white/50">
            {site.schedule.map((row) => (
              <p key={row.label}>
                <span className="text-brand-white/70">{row.label}:</span>{" "}
                {row.value}
              </p>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
