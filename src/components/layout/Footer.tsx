import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { site, nav } from "@/data/site";
import { services } from "@/data/services";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-brand-black-soft">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Marca */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Image
              src={site.logo.src}
              alt={site.name}
              width={site.logo.width}
              height={site.logo.height}
              className="h-14 w-auto"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-brand-white/60">
              {site.shortDescription}
            </p>
          </div>

          {/* Navegación */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-white/40">
              Navegación
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-brand-white/75 transition-colors hover:text-brand-yellow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Servicios */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-white/40">
              Servicios
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/proyectos?categoria=${encodeURIComponent(service.name)}`}
                    className="text-sm text-brand-white/75 transition-colors hover:text-brand-yellow"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-brand-white/40">
              Contacto
            </h3>
            <a
              href={site.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-4 py-2.5 font-display text-sm font-semibold text-brand-black transition-colors hover:bg-brand-yellow-dim"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              {site.whatsapp.display}
            </a>
            <dl className="mt-6 space-y-2">
              {site.schedule.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 text-sm">
                  <dt className="text-brand-white/50">{row.label}</dt>
                  <dd className="text-brand-white/80">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-brand-white/40 sm:flex-row">
          <p>
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p>Diseño y desarrollo por JohanSoftware.</p>
        </div>
      </div>
    </footer>
  );
}
