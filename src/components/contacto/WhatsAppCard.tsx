import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function WhatsAppCard() {
  return (
    <AnimatedSection
      direction="none"
      delay={0.08}
      className="relative flex flex-col items-start overflow-hidden rounded-3xl bg-brand-yellow p-7 sm:p-9"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #0A0A0B 0px, #0A0A0B 1.5px, transparent 1.5px, transparent 22px)",
        }}
      />
      <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-black text-brand-yellow">
        <FaWhatsapp className="h-7 w-7" aria-hidden="true" />
      </span>

      <h2 className="relative mt-6 font-display text-2xl font-extrabold tracking-tight text-brand-black">
        Escríbenos por WhatsApp
      </h2>
      <p className="relative mt-2 max-w-sm text-sm leading-relaxed text-brand-black/75">
        Es nuestro único canal de contacto. Cuéntanos qué producto necesitas,
        la cantidad y para cuándo lo requieres, y te respondemos con tu
        cotización.
      </p>

      <p className="relative mt-6 font-display text-xl font-bold text-brand-black">
        {site.whatsapp.display}
      </p>

      <a
        href={site.whatsapp.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-brand-black px-6 py-3.5 font-display text-sm font-semibold text-brand-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
        Cotizar por WhatsApp
      </a>
    </AnimatedSection>
  );
}
