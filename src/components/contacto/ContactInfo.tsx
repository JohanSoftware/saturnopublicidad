import { Clock, MapPin } from "lucide-react";
import { site } from "@/data/site";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function ContactInfo() {
  return (
    <AnimatedSection
      direction="none"
      className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-brand-black-soft p-7 sm:p-9"
    >
      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-yellow">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-base font-semibold text-brand-white">
            Ubicación
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-brand-white/60">
            {site.city}, {site.country}
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-yellow">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="w-full">
          <h2 className="font-display text-base font-semibold text-brand-white">
            Horario de atención
          </h2>
          <dl className="mt-3 space-y-2">
            {site.schedule.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 border-b border-white/5 pb-2 text-sm last:border-b-0 last:pb-0"
              >
                <dt className="text-brand-white/55">{row.label}</dt>
                <dd className="font-medium text-brand-white/85">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </AnimatedSection>
  );
}
