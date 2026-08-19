"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const tags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  ul: motion.ul,
  article: motion.article,
} as const;

type Tag = keyof typeof tags;

type AnimatedSectionProps = {
  children: ReactNode;
  as?: Tag;
  className?: string;
  delay?: number;
  direction?: "up" | "none";
};

/**
 * Envoltorio de animación "a prueba de fallos".
 *
 * Regla crítica del brief: ningún contenido puede quedar invisible si
 * Framer Motion o el IntersectionObserver fallan. Por eso:
 *  1. Marcamos el elemento con `data-animate`.
 *  2. En globals.css, mientras el <html> no tenga la clase "js" (que solo
 *     se agrega si el navegador ejecuta JS), forzamos opacity/transform a
 *     su estado final con !important, ganándole al estilo inline de
 *     Framer Motion.
 *  3. Si `prefers-reduced-motion` está activo, no animamos en absoluto.
 */
export default function AnimatedSection({
  children,
  as = "div",
  className,
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();
  const MotionTag = tags[as] ?? motion.div;

  const variants: Variants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion || direction === "none" ? 0 : 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <MotionTag
      data-animate
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px 0px" }}
      variants={variants}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
