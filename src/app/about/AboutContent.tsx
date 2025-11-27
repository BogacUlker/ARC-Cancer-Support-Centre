"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Users,
  Target,
  Sparkles,
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
} from "lucide-react";
import { Section } from "@/components/layout/Container";
import { SectionHeader, BlobDecorator } from "@/components/sections/SectionHeader";
import { TeamMemberCard } from "@/components/cards/TeamMemberCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { teamMembers } from "@/data/teamMembers";
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight, viewportConfig } from "@/lib/animations";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    description:
      "We meet every person with empathy, understanding, and genuine care for their well-being.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "We believe in the healing power of connection and create spaces where no one feels alone.",
  },
  {
    icon: Target,
    title: "Empowerment",
    description:
      "We provide knowledge and tools so individuals can make informed decisions about their journey.",
  },
  {
    icon: Sparkles,
    title: "Hope",
    description:
      "We foster optimism and celebrate every victory, big and small, in the cancer journey.",
  },
];

const milestones = [
  { year: "1995", event: "ARC founded by Dr. Amanda Foster after her own cancer journey" },
  { year: "2000", event: "Opened first dedicated support centre" },
  { year: "2005", event: "Launched caregiver support programs" },
  { year: "2010", event: "Expanded to serve 5,000+ individuals annually" },
  { year: "2015", event: "Introduced virtual support group options" },
  { year: "2020", event: "24/7 crisis helpline established" },
  { year: "2024", event: "Serving 15,000+ patients and families" },
];

export function AboutContent() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 gradient-hero overflow-hidden">
        <BlobDecorator position="top-right" color="var(--color-primary-100)" size="md" />
        <BlobDecorator position="bottom-left" color="var(--color-accent-100)" size="sm" />

        <div className="container-base relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-surface)] shadow-[var(--shadow-md)] text-[var(--color-primary-600)] text-sm font-medium mb-6"
            >
              <Heart className="w-4 h-4" fill="currentColor" />
              Since 1995
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[var(--font-lora)] text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-6"
            >
              About ARC
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto"
            >
              For nearly three decades, ARC Cancer Support Centre has been a
              beacon of hope, providing free support services to cancer patients
              and their families.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <Section background="surface" paddingY="lg">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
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
              No One Faces Cancer Alone
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed mb-6">
              ARC Cancer Support Centre is dedicated to providing comprehensive,
              free support services to anyone affected by cancer. We believe that
              emotional and educational support is as vital as medical treatment.
            </p>
            <p className="text-[var(--color-text-secondary)] leading-relaxed">
              Our programs address the emotional, educational, and practical
              challenges that arise during and after cancer diagnosis and
              treatment. From the moment of diagnosis through survivorship, we're
              here to help you find strength, knowledge, and community.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-4"
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            {values.map((value) => (
              <motion.div key={value.title} variants={fadeInUp}>
                <Card variant="outline" padding="md" hover={false}>
                  <value.icon className="w-8 h-8 text-[var(--color-primary-500)] mb-3" />
                  <h3 className="font-semibold text-[var(--color-text-primary)] mb-1">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* Timeline */}
      <Section background="default" paddingY="lg">
        <SectionHeader
          subtitle="Our Journey"
          title="Milestones"
          description="From our founding to today, we've grown alongside our community."
        />

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-[var(--color-border)]" />

            {/* Milestones */}
            <motion.div
              className="space-y-8"
              initial="initial"
              whileInView="animate"
              viewport={viewportConfig}
              variants={staggerContainer}
            >
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  variants={fadeInUp}
                  className={`relative flex items-center gap-6 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[var(--color-primary-500)] -translate-x-1/2 z-10" />

                  {/* Content */}
                  <div
                    className={`ml-12 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <div className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary-100)] text-[var(--color-primary-700)] text-sm font-semibold mb-2">
                      {milestone.year}
                    </div>
                    <p className="text-[var(--color-text-secondary)]">
                      {milestone.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </Section>

      {/* Team Section */}
      <Section background="surface" paddingY="lg" id="team">
        <SectionHeader
          subtitle="Our People"
          title="Meet Our Team"
          description="Dedicated professionals and volunteers committed to supporting our community."
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {teamMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </motion.div>
      </Section>

      {/* Contact Section */}
      <Section background="default" paddingY="lg" id="contact">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
            variants={fadeInLeft}
          >
            <span className="inline-block text-[var(--color-primary-600)] font-medium text-sm uppercase tracking-wider mb-2">
              Get In Touch
            </span>
            <h2 className="font-[var(--font-lora)] text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] mb-6">
              Contact Us
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">
              Whether you're seeking support, want to volunteer, or have
              questions about our services, we're here to help.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-primary-50)] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[var(--color-primary-600)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    Visit Us
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">
                    123 Hope Street
                    <br />
                    Anytown, ST 12345
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-accent-50)] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[var(--color-accent-600)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    Call Us
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">
                    24/7 Support: 1-800-ARC-HOPE
                    <br />
                    Office: (555) 123-4567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-[var(--color-secondary-50)] flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-[var(--color-secondary-600)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    Email Us
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">
                    support@arccancer.org
                    <br />
                    volunteer@arccancer.org
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text-primary)]">
                    Hours
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">
                    Mon-Fri: 8am - 8pm
                    <br />
                    Sat: 9am - 5pm | Sun: Closed
                    <br />
                    <span className="text-[var(--color-primary-600)]">
                      Crisis Line: 24/7
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial="initial"
            whileInView="whileInView"
            viewport={viewportConfig}
            variants={fadeInRight}
          >
            <Card variant="elevated" padding="lg" hover={false}>
              {!isSubmitted ? (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <Input
                    label="Your Name"
                    value={contactForm.name}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, name: e.target.value })
                    }
                    required
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, email: e.target.value })
                    }
                    required
                  />

                  <Select
                    label="Subject"
                    placeholder="Select a topic"
                    options={[
                      { value: "support", label: "I need support" },
                      { value: "volunteer", label: "I want to volunteer" },
                      { value: "donate", label: "Questions about donating" },
                      { value: "programs", label: "Program information" },
                      { value: "other", label: "Other" },
                    ]}
                    value={contactForm.subject}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, subject: e.target.value })
                    }
                    required
                  />

                  <Textarea
                    label="Message"
                    placeholder="How can we help you?"
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, message: e.target.value })
                    }
                    required
                  />

                  <Button
                    type="submit"
                    variant="cta"
                    size="lg"
                    fullWidth
                    isLoading={isSubmitting}
                    leftIcon={<Send className="w-4 h-4" />}
                  >
                    Send Message
                  </Button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-[var(--font-lora)] text-xl font-semibold text-[var(--color-text-primary)] mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-[var(--color-text-secondary)]">
                    Thank you for reaching out. We'll get back to you within 24
                    hours.
                  </p>
                </motion.div>
              )}
            </Card>
          </motion.div>
        </div>
      </Section>
    </>
  );
}
