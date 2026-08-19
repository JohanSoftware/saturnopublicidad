"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { site, nav } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Evita el scroll del body cuando el menú móvil está abierto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open
          ? "bg-brand-black/90 backdrop-blur-md border-b border-white/10"
          : "bg-brand-black/40 backdrop-blur-sm border-b border-transparent",
      )}
      style={{ height: "var(--header-height)" }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="relative z-10 flex shrink-0 items-center"
          aria-label={site.name}
        >
          <Image
            src={site.logo.src}
            alt={site.name}
            width={site.logo.width}
            height={site.logo.height}
            priority
            className="h-11 w-auto sm:h-12"
          />
        </Link>

        {/* Navegación desktop */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navegación principal"
        >
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 font-display text-sm font-medium tracking-tight transition-colors",
                  active
                    ? "text-brand-yellow"
                    : "text-brand-white/80 hover:text-brand-yellow",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand-yellow px-5 py-2.5 font-display text-sm font-semibold text-brand-black transition-all hover:bg-brand-yellow-dim active:scale-[0.98] sm:inline-flex"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </a>

          {/* Botón hamburguesa (mobile) */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-white transition-colors hover:bg-white/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
          >
            {open ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Panel de navegación móvil. Sin display:none: usamos altura/opacidad
          para que el contenido nunca deje de existir en el DOM. */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-b border-white/10 bg-brand-black/95 backdrop-blur-md transition-[max-height,opacity] duration-300 ease-out md:hidden",
          open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0",
        )}
      >
        <nav
          className="flex flex-col gap-1 px-4 pb-6 pt-2 sm:px-6"
          aria-label="Navegación móvil"
        >
          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 font-display text-base font-medium",
                  active
                    ? "bg-white/5 text-brand-yellow"
                    : "text-brand-white/85 hover:bg-white/5 hover:text-brand-yellow",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={site.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-brand-yellow px-5 py-3 font-display text-sm font-semibold text-brand-black"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            Escribir por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
