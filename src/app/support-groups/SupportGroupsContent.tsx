"use client";

import { motion } from "framer-motion";
import { Users, Calendar, Clock, Phone } from "lucide-react";
import { Section } from "@/components/layout/Container";
import { SectionHeader, BlobDecorator } from "@/components/sections/SectionHeader";
import { SupportGroupCard } from "@/components/cards/SupportGroupCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/Tabs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { supportGroups } from "@/data/supportGroups";
import { supportGroupFaqs } from "@/data/faqs";
import { staggerContainer, fadeInUp, viewportConfig } from "@/lib/animations";

const schedule = {
  monday: [
    { time: "10:00 AM", name: "Cancer Type Support", type: "Breast Cancer" },
    { time: "2:00 PM", name: "Newly Diagnosed", type: "Open to All" },
  ],
  tuesday: [
    { time: "6:00 PM", name: "Caregivers Circle", type: "Virtual Available" },
  ],
  wednesday: [
    { time: "10:00 AM", name: "Cancer Type Support", type: "Lung Cancer" },
    { time: "7:00 PM", name: "Young Adults (18-39)", type: "Virtual" },
  ],
  thursday: [
    { time: "4:00 PM", name: "Bereavement Support", type: "Virtual Available" },
    { time: "6:00 PM", name: "Caregivers Circle", type: "In-Person" },
  ],
  friday: [
    { time: "10:00 AM", name: "Cancer Type Support", type: "Prostate Cancer" },
  ],
  saturday: [
    { time: "10:00 AM", name: "Survivor Wellness", type: "In-Person" },
  ],
};

export function SupportGroupsContent() {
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
              <Users className="w-4 h-4" />
              Find Your Community
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[var(--font-lora)] text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-6"
            >
              Support Groups
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto"
            >
              Connect with others who truly understand your journey. Our support
              groups provide a safe, confidential space to share experiences,
              find encouragement, and build lasting connections.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Groups Grid */}
      <Section background="surface" paddingY="lg">
        <SectionHeader
          subtitle="Our Groups"
          title="Find the Right Group for You"
          description="We offer a variety of support groups tailored to different needs and experiences."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {supportGroups.map((group) => (
            <SupportGroupCard key={group.id} group={group} />
          ))}
        </motion.div>
      </Section>

      {/* Weekly Schedule */}
      <Section background="default" paddingY="lg">
        <SectionHeader
          subtitle="Weekly Schedule"
          title="When We Meet"
          description="Choose from multiple meeting times throughout the week. All times are in local time."
        />

        <Tabs defaultValue="monday" className="max-w-4xl mx-auto">
          <TabsList className="flex-wrap justify-center mb-8">
            {Object.keys(schedule).map((day) => (
              <TabsTrigger key={day} value={day} className="capitalize">
                {day}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(schedule).map(([day, sessions]) => (
            <TabsContent key={day} value={day}>
              <div className="bg-[var(--color-surface)] rounded-[var(--radius-xl)] shadow-[var(--shadow-md)] overflow-hidden">
                {sessions.length > 0 ? (
                  <div className="divide-y divide-[var(--color-border-light)]">
                    {sessions.map((session, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 md:p-6 hover:bg-[var(--color-border-light)] transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                            <Clock className="w-4 h-4" />
                            <span className="font-medium">{session.time}</span>
                          </div>
                          <div>
                            <h4 className="font-medium text-[var(--color-text-primary)]">
                              {session.name}
                            </h4>
                            <p className="text-sm text-[var(--color-text-secondary)]">
                              {session.type}
                            </p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Learn More
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-[var(--color-text-muted)]">
                    No scheduled groups on this day.
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Section>

      {/* FAQ Section */}
      <Section background="surface" paddingY="lg">
        <SectionHeader
          subtitle="Common Questions"
          title="Frequently Asked Questions"
          description="Get answers to common questions about our support groups."
        />

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" defaultValue="1">
            {supportGroupFaqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger value={faq.id}>{faq.question}</AccordionTrigger>
                <AccordionContent value={faq.id}>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      {/* CTA Section */}
      <Section background="primary" paddingY="lg">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-[var(--font-lora)] text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] mb-4">
            Ready to Join a Group?
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] mb-8">
            Our support services team is here to help you find the perfect group
            and answer any questions you may have.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="cta" size="lg" leftIcon={<Calendar className="w-5 h-5" />}>
              Register Interest
            </Button>
            <Button variant="outline" size="lg" leftIcon={<Phone className="w-5 h-5" />}>
              Call Us: 1-800-ARC-HOPE
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
