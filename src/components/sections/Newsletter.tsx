"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { fadeInUp, viewportConfig } from "@/lib/animations";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    setIsLoading(false);
  };

  return (
    <Section background="surface" paddingY="lg">
      <motion.div
        className="max-w-4xl mx-auto bg-gradient-to-br from-[var(--color-primary-500)] to-[var(--color-accent-500)] rounded-[var(--radius-2xl)] p-8 md:p-12 relative overflow-hidden"
        initial="initial"
        whileInView="whileInView"
        viewport={viewportConfig}
        variants={fadeInUp}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 text-center text-white">
          {!isSubmitted ? (
            <>
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Mail className="w-7 h-7" />
              </div>

              <h2 className="font-[var(--font-lora)] text-2xl md:text-3xl font-semibold mb-3">
                Stay Connected
              </h2>

              <p className="text-white/90 mb-8 max-w-md mx-auto">
                Subscribe to receive updates about events, resources, and stories
                of hope from our community.
              </p>

              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <div className="flex-1">
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white focus:ring-white/20"
                  />
                </div>
                <Button
                  type="submit"
                  variant="secondary"
                  isLoading={isLoading}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                  className="bg-white text-[var(--color-primary-600)] hover:bg-white/90"
                >
                  Subscribe
                </Button>
              </form>

              <p className="text-white/60 text-xs mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-8"
            >
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="font-[var(--font-lora)] text-2xl font-semibold mb-2">
                Thank You!
              </h3>
              <p className="text-white/90">
                You're now subscribed to our newsletter.
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
    </Section>
  );
}
