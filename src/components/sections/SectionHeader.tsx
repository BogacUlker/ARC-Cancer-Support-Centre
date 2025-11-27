"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp, viewportConfig } from "@/lib/animations";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  titleAs?: "h1" | "h2" | "h3";
  className?: string;
  children?: React.ReactNode;
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = "center",
  titleAs: TitleTag = "h2",
  className,
  children,
}: SectionHeaderProps) {
  const alignClasses = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <motion.div
      className={cn(
        "max-w-3xl mb-10 md:mb-14",
        alignClasses[align],
        className
      )}
      initial="initial"
      whileInView="whileInView"
      viewport={viewportConfig}
      variants={fadeInUp}
    >
      {subtitle && (
        <span className="inline-block text-[var(--color-primary-600)] font-medium text-sm uppercase tracking-wider mb-2">
          {subtitle}
        </span>
      )}
      <TitleTag
        className={cn(
          "font-[var(--font-lora)] font-semibold text-[var(--color-text-primary)]",
          TitleTag === "h1" && "text-4xl md:text-5xl lg:text-6xl",
          TitleTag === "h2" && "text-3xl md:text-4xl",
          TitleTag === "h3" && "text-2xl md:text-3xl"
        )}
      >
        {title}
      </TitleTag>
      {description && (
        <p className="mt-4 text-lg text-[var(--color-text-secondary)] leading-relaxed">
          {description}
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </motion.div>
  );
}

// Simple divider component
export function SectionDivider() {
  return (
    <div className="w-full py-8">
      <div className="w-24 h-1 mx-auto rounded-full bg-gradient-to-r from-[var(--color-primary-400)] to-[var(--color-accent-400)]" />
    </div>
  );
}

// Organic wave divider
interface WaveDividerProps {
  flip?: boolean;
  color?: string;
  className?: string;
}

export function WaveDivider({
  flip = false,
  color = "var(--color-surface)",
  className,
}: WaveDividerProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden leading-[0]",
        flip && "rotate-180",
        className
      )}
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block w-full h-[60px] md:h-[80px]"
        fill={color}
      >
        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
      </svg>
    </div>
  );
}

// Blob shape decorator
interface BlobDecoratorProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BlobDecorator({
  position = "top-right",
  color = "var(--color-primary-100)",
  size = "md",
  className,
}: BlobDecoratorProps) {
  const positionClasses = {
    "top-left": "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
    "top-right": "top-0 right-0 translate-x-1/2 -translate-y-1/2",
    "bottom-left": "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
    "bottom-right": "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
  };

  const sizeClasses = {
    sm: "w-32 h-32 md:w-48 md:h-48",
    md: "w-48 h-48 md:w-72 md:h-72",
    lg: "w-64 h-64 md:w-96 md:h-96",
  };

  return (
    <div
      className={cn(
        "absolute blob-shape opacity-50 -z-10",
        positionClasses[position],
        sizeClasses[size],
        className
      )}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    />
  );
}
