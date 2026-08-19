"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  image: string;
  alt: string;
};

type HeroCarouselProps = {
  slides: HeroSlide[];
  /** Milisegundos entre cada cambio automático. */
  intervalMs?: number;
};

export default function HeroCarousel({
  slides,
  intervalMs = 5000,
}: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (next: number) => {
      setIndex(((next % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  const goNext = useCallback(() => goTo(index + 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1), [goTo, index]);

  // Autoplay: se detiene si el usuario pasa el mouse/foco por encima, si
  // prefiere movimiento reducido, o si solo hay una imagen.
  useEffect(() => {
    if (paused || reduceMotion || slides.length <= 1) return;

    timerRef.current = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, intervalMs);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [paused, reduceMotion, slides.length, intervalMs]);

  if (slides.length === 0) return null;

  const current = slides[index];

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-white/10 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
        {/* Imagen base (sin JS) para que el contenido nunca desaparezca:
            siempre se muestra la primera foto aunque la animación falle. */}
        <Image
          src={slides[0].image}
          alt={slides[0].alt}
          fill
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />

        <AnimatePresence mode="sync">
          <motion.div
            key={current.image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Anuncia el cambio de foto a lectores de pantalla sin duplicar
            la imagen visualmente. */}
        <p className="sr-only" aria-live="polite">
          {current.alt}
        </p>

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Foto anterior"
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-brand-black/60 p-2 text-brand-white backdrop-blur transition-colors hover:bg-brand-yellow hover:text-brand-black"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Foto siguiente"
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-brand-black/60 p-2 text-brand-white backdrop-blur transition-colors hover:bg-brand-yellow hover:text-brand-black"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ir a la foto ${i + 1}`}
                  aria-current={i === index}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === index
                      ? "w-6 bg-brand-yellow"
                      : "w-2 bg-white/40 hover:bg-white/70",
                  )}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
