"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Gift,
  RefreshCw,
  Shield,
  CheckCircle,
  CreditCard,
} from "lucide-react";
import { Section } from "@/components/layout/Container";
import { SectionHeader, BlobDecorator } from "@/components/sections/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { donationTiers } from "@/data/donationTiers";
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight, viewportConfig } from "@/lib/animations";
import { cn, formatCurrency } from "@/lib/utils";

const impactItems = [
  { amount: 25, impact: "Provides a comfort kit for a new patient" },
  { amount: 50, impact: "Funds one support group session" },
  { amount: 100, impact: "Sponsors a wellness workshop" },
  { amount: 250, impact: "Supports a family for one month" },
  { amount: 500, impact: "Trains a new support group facilitator" },
  { amount: 1000, impact: "Funds our crisis helpline for one week" },
];

export function DonateContent() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(50);
  const [customAmount, setCustomAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [tributeType, setTributeType] = useState<"none" | "honor" | "memory">("none");

  const finalAmount = customAmount ? parseInt(customAmount) : selectedAmount;

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-[var(--color-primary-500)] to-[var(--color-accent-500)] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-white" />
          <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-white" />
        </div>

        <div className="container-base relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center text-white"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-sm font-medium mb-6"
            >
              <Heart className="w-4 h-4" fill="currentColor" />
              Make a Difference Today
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[var(--font-lora)] text-4xl md:text-5xl lg:text-6xl font-semibold mb-6"
            >
              Your Gift Brings Hope
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-xl text-white/90 max-w-2xl mx-auto"
            >
              Every donation helps us provide free support services to cancer
              patients and families who need it most.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Donation Form Section */}
      <Section background="surface" paddingY="xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Amount Selection */}
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
            variants={fadeInLeft}
          >
            <h2 className="font-[var(--font-lora)] text-2xl md:text-3xl font-semibold text-[var(--color-text-primary)] mb-6">
              Choose Your Gift Amount
            </h2>

            {/* Preset Amounts */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              {donationTiers.map((tier) => (
                <button
                  key={tier.id}
                  onClick={() => {
                    setSelectedAmount(tier.amount);
                    setCustomAmount("");
                  }}
                  className={cn(
                    "relative p-4 rounded-[var(--radius-xl)] border-2 transition-all",
                    selectedAmount === tier.amount && !customAmount
                      ? "border-[var(--color-primary-500)] bg-[var(--color-primary-50)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-primary-300)]"
                  )}
                >
                  {tier.isPopular && (
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-[var(--color-primary-500)] text-white text-xs font-medium">
                      Popular
                    </span>
                  )}
                  <div className="text-2xl font-bold text-[var(--color-text-primary)]">
                    {formatCurrency(tier.amount)}
                  </div>
                  <div className="text-xs text-[var(--color-text-muted)] mt-1">
                    {tier.title}
                  </div>
                </button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                Or enter a custom amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
                  $
                </span>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="w-full pl-8 pr-4 py-3 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] focus:outline-none focus:border-[var(--color-primary-500)] focus:ring-2 focus:ring-[var(--color-primary-500)]/20"
                />
              </div>
            </div>

            {/* Recurring Toggle */}
            <div className="mb-6">
              <button
                onClick={() => setIsRecurring(!isRecurring)}
                className={cn(
                  "flex items-center gap-3 w-full p-4 rounded-[var(--radius-xl)] border-2 transition-all",
                  isRecurring
                    ? "border-[var(--color-accent-500)] bg-[var(--color-accent-50)]"
                    : "border-[var(--color-border)] hover:border-[var(--color-accent-300)]"
                )}
              >
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    isRecurring
                      ? "bg-[var(--color-accent-500)] text-white"
                      : "bg-[var(--color-border-light)] text-[var(--color-text-muted)]"
                  )}
                >
                  <RefreshCw className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="font-medium text-[var(--color-text-primary)]">
                    Make it monthly
                  </div>
                  <div className="text-sm text-[var(--color-text-secondary)]">
                    Provide ongoing support with a recurring gift
                  </div>
                </div>
              </button>
            </div>

            {/* Tribute Options */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-3">
                Give in honor or memory of someone (optional)
              </label>
              <div className="flex gap-3">
                {[
                  { value: "none", label: "No tribute" },
                  { value: "honor", label: "In honor of" },
                  { value: "memory", label: "In memory of" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTributeType(option.value as typeof tributeType)}
                    className={cn(
                      "flex-1 py-2 px-4 rounded-[var(--radius-lg)] text-sm font-medium transition-colors",
                      tributeType === option.value
                        ? "bg-[var(--color-secondary-500)] text-white"
                        : "bg-[var(--color-border-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              {tributeType !== "none" && (
                <div className="mt-3">
                  <Input
                    placeholder="Honoree's name"
                    className="bg-[var(--color-surface)]"
                  />
                </div>
              )}
            </div>

            {/* Impact Display */}
            {finalAmount && finalAmount > 0 && (
              <Card variant="outline" padding="md" hover={false} className="bg-[var(--color-primary-50)]/50">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--color-primary-500)] flex items-center justify-center flex-shrink-0">
                    <Gift className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-[var(--color-text-primary)]">
                      Your impact
                    </div>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {impactItems.find((item) => finalAmount >= item.amount)?.impact ||
                        "Every gift makes a difference"}
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </motion.div>

          {/* Right: Donor Information */}
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
            variants={fadeInRight}
          >
            <Card variant="elevated" padding="lg" hover={false}>
              <h3 className="font-[var(--font-lora)] text-xl font-semibold text-[var(--color-text-primary)] mb-6">
                Your Information
              </h3>

              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="First Name" required />
                  <Input label="Last Name" required />
                </div>

                <Input label="Email" type="email" required />

                <Input label="Phone" type="tel" />

                <div className="pt-4 border-t border-[var(--color-border-light)]">
                  <h4 className="font-medium text-[var(--color-text-primary)] mb-4 flex items-center gap-2">
                    <CreditCard className="w-4 h-4" />
                    Payment Details
                  </h4>

                  <Input label="Card Number" placeholder="1234 5678 9012 3456" />

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <Input label="Expiry Date" placeholder="MM/YY" />
                    <Input label="CVC" placeholder="123" />
                  </div>
                </div>

                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    fullWidth
                    leftIcon={<Heart className="w-5 h-5" fill="currentColor" />}
                  >
                    Donate {finalAmount ? formatCurrency(finalAmount) : ""}{" "}
                    {isRecurring ? "Monthly" : ""}
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-6 pt-4 text-sm text-[var(--color-text-muted)]">
                  <div className="flex items-center gap-1">
                    <Shield className="w-4 h-4" />
                    <span>Secure</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>Tax-Deductible</span>
                  </div>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </Section>

      {/* Impact Section */}
      <Section background="default" paddingY="lg">
        <SectionHeader
          subtitle="Your Generosity at Work"
          title="Where Your Gift Goes"
          description="100% of your donation goes directly to supporting cancer patients and their families."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {impactItems.map((item, index) => (
            <motion.div key={item.amount} variants={fadeInUp}>
              <Card variant="outline" padding="md" hover={false}>
                <div className="flex items-center gap-4">
                  <div className="text-2xl font-bold text-[var(--color-primary-600)]">
                    {formatCurrency(item.amount)}
                  </div>
                  <div className="text-[var(--color-text-secondary)]">
                    {item.impact}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </Section>
    </>
  );
}
