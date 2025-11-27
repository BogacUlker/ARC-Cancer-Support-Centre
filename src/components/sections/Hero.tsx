"use client";

import { motion } from "framer-motion";
import { Heart, ArrowRight, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { fadeInUp, staggerContainer, fadeIn } from "@/lib/animations";
import { BlobDecorator } from "./SectionHeader";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <BlobDecorator position="top-right" color="var(--color-primary-100)" size="lg" />
      <BlobDecorator position="bottom-left" color="var(--color-accent-100)" size="md" />

      {/* Floating shapes */}
      <motion.div
        className="absolute top-1/4 right-[15%] w-16 h-16 rounded-full bg-[var(--color-secondary-200)] opacity-60 hidden lg:block"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 5, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/3 left-[10%] w-12 h-12 rounded-full bg-[var(--color-primary-200)] opacity-50 hidden lg:block"
        animate={{
          y: [0, 10, 0],
          rotate: [0, -5, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      <Container className="relative z-10 py-16 md:py-24">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Badge */}
          <motion.div variants={fadeIn} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-surface)] shadow-[var(--shadow-md)] text-[var(--color-primary-600)] text-sm font-medium">
              <Heart className="w-4 h-4" fill="currentColor" />
              Supporting cancer patients & families since 1995
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            variants={fadeInUp}
            className="font-[var(--font-lora)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-[var(--color-text-primary)] leading-tight mb-6"
          >
            You Are Not{" "}
            <span className="text-gradient">Alone</span>
            <br />
            In This Journey
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={fadeInUp}
            className="text-lg md:text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            ARC Cancer Support Centre provides compassionate support, educational resources,
            and a caring community for cancer patients and their families.
            Together, we find strength.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="cta"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Get Support
            </Button>
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Heart className="w-5 h-5" />}
            >
              Give Support
            </Button>
          </motion.div>

          {/* Stats preview */}
          <motion.div
            variants={fadeInUp}
            className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
          >
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-semibold text-[var(--color-primary-600)]">
                15K+
              </div>
              <div className="text-sm text-[var(--color-text-muted)]">
                Lives Touched
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-semibold text-[var(--color-accent-500)]">
                45
              </div>
              <div className="text-sm text-[var(--color-text-muted)]">
                Support Groups
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-semibold text-[var(--color-secondary-600)]">
                29
              </div>
              <div className="text-sm text-[var(--color-text-muted)]">
                Years of Hope
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
            fill="var(--color-surface)"
          />
        </svg>
      </div>
    </section>
  );
}
