"use client";

import { motion } from "framer-motion";
import { ArrowRight, Heart, Users, BookOpen } from "lucide-react";
import Link from "next/link";
import { Section } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { fadeInUp, fadeInLeft, fadeInRight, viewportConfig, staggerContainer } from "@/lib/animations";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description: "Every interaction guided by empathy and understanding",
  },
  {
    icon: Users,
    title: "Community",
    description: "Building connections that heal and strengthen",
  },
  {
    icon: BookOpen,
    title: "Empowerment",
    description: "Providing knowledge and tools for informed decisions",
  },
];

export function Mission() {
  return (
    <Section background="default" paddingY="xl">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Content */}
        <motion.div
          initial="initial"
          whileInView="whileInView"
          viewport={viewportConfig}
          variants={fadeInLeft}
        >
          <span className="inline-block text-[var(--color-primary-600)] font-medium text-sm uppercase tracking-wider mb-2">
            Our Mission
          </span>

          <h2 className="font-[var(--font-lora)] text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] mb-6">
            Supporting Every Step of the Journey
          </h2>

          <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-6">
            Since 1995, ARC Cancer Support Centre has been a haven of hope for those
            affected by cancer. We believe no one should face cancer alone, and we're
            committed to providing free, comprehensive support services to patients,
            survivors, and their loved ones.
          </p>

          <p className="text-[var(--color-text-secondary)] leading-relaxed mb-8">
            Our programs address the emotional, educational, and practical needs that
            arise during and after cancer treatment. From diagnosis through survivorship,
            we're here to help you find strength, knowledge, and community.
          </p>

          <Link href="/about">
            <Button
              variant="primary"
              rightIcon={<ArrowRight className="w-4 h-4" />}
            >
              Learn About Us
            </Button>
          </Link>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          className="grid gap-6"
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={staggerContainer}
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={fadeInRight}
              className="flex gap-5 p-6 rounded-[var(--radius-xl)] bg-[var(--color-surface)] shadow-[var(--shadow-md)]"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  backgroundColor:
                    index === 0
                      ? "var(--color-primary-50)"
                      : index === 1
                      ? "var(--color-accent-50)"
                      : "var(--color-secondary-50)",
                }}
              >
                <value.icon
                  className="w-6 h-6"
                  style={{
                    color:
                      index === 0
                        ? "var(--color-primary-600)"
                        : index === 1
                        ? "var(--color-accent-600)"
                        : "var(--color-secondary-600)",
                  }}
                />
              </div>
              <div>
                <h3 className="font-[var(--font-lora)] text-lg font-semibold text-[var(--color-text-primary)] mb-1">
                  {value.title}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
