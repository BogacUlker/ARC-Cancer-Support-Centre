"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/layout/Container";
import { SectionHeader } from "./SectionHeader";
import { impactStats } from "@/data/impactStats";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { formatNumber } from "@/lib/utils";
import { staggerContainer, fadeInUp, viewportConfig } from "@/lib/animations";

// Animated counter component
function AnimatedCounter({
  value,
  suffix = "",
  duration = 2000,
  shouldAnimate,
}: {
  value: number;
  suffix?: string;
  duration?: number;
  shouldAnimate: boolean;
}) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!shouldAnimate) {
      setCount(value);
      return;
    }

    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);

      // Easing function (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);
      countRef.current = Math.floor(easeOut * value);
      setCount(countRef.current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animate);

    return () => {
      startTimeRef.current = null;
    };
  }, [value, duration, shouldAnimate]);

  return (
    <span>
      {formatNumber(count)}
      {suffix}
    </span>
  );
}

export function ImpactStats() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.3 });

  return (
    <Section background="default" paddingY="xl">
      <SectionHeader
        subtitle="Our Impact"
        title="Making a Difference Together"
        description="For nearly three decades, ARC has been a beacon of hope for cancer patients and their families."
      />

      <motion.div
        ref={ref}
        className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportConfig}
      >
        {impactStats.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={fadeInUp}
            className="text-center"
          >
            <div className="relative inline-block mb-4">
              {/* Background blob */}
              <div
                className="absolute inset-0 blob-shape -z-10 scale-150 opacity-30"
                style={{
                  backgroundColor:
                    index === 0
                      ? "var(--color-primary-200)"
                      : index === 1
                      ? "var(--color-accent-200)"
                      : index === 2
                      ? "var(--color-secondary-200)"
                      : "var(--color-success)",
                }}
              />

              {/* Number */}
              <div
                className="text-4xl md:text-5xl lg:text-6xl font-bold"
                style={{
                  color:
                    index === 0
                      ? "var(--color-primary-600)"
                      : index === 1
                      ? "var(--color-accent-600)"
                      : index === 2
                      ? "var(--color-secondary-600)"
                      : "var(--color-success-dark)",
                }}
              >
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  shouldAnimate={isInView}
                />
              </div>
            </div>

            {/* Label */}
            <h3 className="font-[var(--font-lora)] text-lg md:text-xl font-semibold text-[var(--color-text-primary)] mb-1">
              {stat.label}
            </h3>

            {/* Description */}
            {stat.description && (
              <p className="text-sm text-[var(--color-text-muted)] max-w-[200px] mx-auto">
                {stat.description}
              </p>
            )}
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
