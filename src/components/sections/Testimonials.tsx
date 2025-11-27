"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { Section } from "@/components/layout/Container";
import { SectionHeader, BlobDecorator } from "./SectionHeader";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setCanScrollPrev(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  // Auto-play
  useEffect(() => {
    if (!emblaApi) return;
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <Section background="primary" paddingY="xl" className="relative overflow-hidden">
      <BlobDecorator position="top-left" color="var(--color-secondary-100)" size="md" />
      <BlobDecorator position="bottom-right" color="var(--color-accent-100)" size="sm" />

      <SectionHeader
        subtitle="Stories of Hope"
        title="Voices From Our Community"
        description="Real stories from real people whose lives have been touched by ARC's support and community."
      />

      <div className="relative max-w-4xl mx-auto">
        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-[0_0_100%] min-w-0 px-4"
              >
                <div className="bg-[var(--color-surface)] rounded-[var(--radius-2xl)] p-8 md:p-12 shadow-[var(--shadow-lg)] relative">
                  {/* Quote icon */}
                  <div className="absolute top-6 left-6 md:top-8 md:left-8">
                    <Quote
                      className="w-10 h-10 md:w-12 md:h-12 text-[var(--color-primary-200)]"
                      fill="currentColor"
                    />
                  </div>

                  {/* Quote text */}
                  <blockquote className="relative z-10 pt-8">
                    <p className="text-lg md:text-xl text-[var(--color-text-primary)] leading-relaxed italic">
                      "{testimonial.quote}"
                    </p>
                  </blockquote>

                  {/* Author */}
                  <div className="mt-8 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-accent-400)] flex items-center justify-center text-white font-semibold text-lg">
                      {testimonial.author
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--color-text-primary)]">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-[var(--color-text-secondary)]">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={scrollPrev}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all",
              "bg-[var(--color-surface)] shadow-[var(--shadow-md)]",
              "hover:shadow-[var(--shadow-lg)] hover:scale-105",
              !canScrollPrev && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 text-[var(--color-text-primary)]" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  index === selectedIndex
                    ? "w-6 bg-[var(--color-primary-500)]"
                    : "bg-[var(--color-border)] hover:bg-[var(--color-primary-300)]"
                )}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={scrollNext}
            className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center transition-all",
              "bg-[var(--color-surface)] shadow-[var(--shadow-md)]",
              "hover:shadow-[var(--shadow-lg)] hover:scale-105",
              !canScrollNext && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 text-[var(--color-text-primary)]" />
          </button>
        </div>
      </div>
    </Section>
  );
}
