import type { Metadata } from "next";
import { site } from "@/data/site";
import ContactInfo from "@/components/contacto/ContactInfo";
import WhatsAppCard from "@/components/contacto/WhatsAppCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos por WhatsApp para cotizar tus productos personalizados en Bogotá. Horario de atención y datos de contacto de Saturno Publicidad.",
};

export default function ContactoPage() {
  return (
    <section className="bg-brand-black py-16 lg:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <AnimatedSection>
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-brand-yellow">
              Contacto
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.06}>
            <h1 className="mt-3 text-balance font-display text-3xl font-extrabold tracking-tight text-brand-white sm:text-4xl lg:text-5xl">
              Hablemos de tu próximo proyecto
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <p className="mt-4 text-balance text-brand-white/65">
              {site.name} atiende por WhatsApp: rápido, directo y sin
              intermediarios.
            </p>
          </AnimatedSection>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          <WhatsAppCard />
          <ContactInfo />
        </div>
      </div>
    </section>
  );
}
