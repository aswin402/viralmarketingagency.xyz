"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
} from "framer-motion";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface EditorialRevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  immediate?: boolean;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
  yOffset = 18,
  immediate = false,
  ...props
}: EditorialRevealProps) {
  if (immediate) {
    return (
      <motion.div
        initial={{ y: Math.min(12, yOffset) }}
        animate={{ y: 0 }}
        transition={{
          duration: 0.5,
          delay,
          ease: EDITORIAL_EASE,
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.55,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface ScrollRuleProps {
  className?: string;
}

export function ScrollRule({ className }: ScrollRuleProps) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left center" }}
      className={cn("h-px w-full bg-border", className)}
      aria-hidden="true"
    />
  );
}

interface ParallaxFrameProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
  intensity?: number;
  sizes?: string;
  caption?: string;
}

export function ParallaxFrame({
  src,
  alt,
  className,
  aspectClassName = "aspect-[16/9]",
  priority = false,
  intensity = 8,
  sizes = "(max-width: 768px) 100vw, 90vw",
  caption,
}: ParallaxFrameProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`-${intensity}%`, `${intensity}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  return (
    <figure className={cn("flex flex-col gap-3", className)}>
      <div
        ref={ref}
        className={cn(
          "relative w-full overflow-hidden rounded-lg bg-stone",
          aspectClassName
        )}
      >
        <motion.div
          style={{ y, scale }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
          />
        </motion.div>
      </div>
      {caption ? (
        <figcaption className="font-serif text-sm text-muted-foreground">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function ReadingProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] bg-terracotta"
      aria-hidden="true"
    />
  );
}

interface StaggerGroupProps {
  children: React.ReactNode;
  className?: string;
}

export function StaggerGroup({ children, className }: StaggerGroupProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
