"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Users, BookOpen, Calendar, Heart, ArrowRight } from "lucide-react";
import { Section } from "@/components/layout/Container";
import { SectionHeader } from "./SectionHeader";
import { Card } from "@/components/ui/Card";
import { staggerContainer, fadeInUp, viewportConfig } from "@/lib/animations";

const quickAccessItems = [
  {
    title: "Support Groups",
    description:
      "Find a community that understands. Connect with others facing similar journeys in our supportive group sessions.",
    icon: Users,
    href: "/support-groups",
    color: "var(--color-primary-500)",
    bgColor: "var(--color-primary-50)",
  },
  {
    title: "Resources Library",
    description:
      "Access guides, articles, and videos to help you understand your diagnosis and navigate treatment.",
    icon: BookOpen,
    href: "/resources",
    color: "var(--color-accent-500)",
    bgColor: "var(--color-accent-50)",
  },
  {
    title: "Events Calendar",
    description:
      "Join workshops, wellness sessions, and community events designed to support your journey.",
    icon: Calendar,
    href: "/events",
    color: "var(--color-secondary-600)",
    bgColor: "var(--color-secondary-50)",
  },
  {
    title: "Make a Donation",
    description:
      "Your generosity helps us continue providing free support services to those who need it most.",
    icon: Heart,
    href: "/donate",
    color: "var(--color-error)",
    bgColor: "#FDF2F4",
  },
];

export function QuickAccess() {
  return (
    <Section background="surface" paddingY="lg">
      <SectionHeader
        subtitle="How Can We Help?"
        title="Find the Support You Need"
        description="Whether you're newly diagnosed, in treatment, a survivor, or caring for a loved one—we're here for you."
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={viewportConfig}
      >
        {quickAccessItems.map((item) => (
          <motion.div key={item.title} variants={fadeInUp}>
            <Link href={item.href} className="block h-full">
              <Card
                variant="interactive"
                padding="lg"
                className="h-full flex flex-col"
              >
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <item.icon
                    className="w-7 h-7"
                    style={{ color: item.color }}
                  />
                </div>

                {/* Content */}
                <h3 className="font-[var(--font-lora)] text-xl font-semibold text-[var(--color-text-primary)] mb-2">
                  {item.title}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed flex-1">
                  {item.description}
                </p>

                {/* Link indicator */}
                <div
                  className="flex items-center gap-1 mt-4 text-sm font-medium transition-colors"
                  style={{ color: item.color }}
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
