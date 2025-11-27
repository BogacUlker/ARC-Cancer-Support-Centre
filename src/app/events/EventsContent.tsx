"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Grid,
  List,
} from "lucide-react";
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  isToday,
  parseISO,
} from "date-fns";
import { Section } from "@/components/layout/Container";
import { SectionHeader, BlobDecorator } from "@/components/sections/SectionHeader";
import { EventCard } from "@/components/cards/EventCard";
import { Badge, EventBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { events } from "@/data/events";
import { EventType } from "@/types";
import { staggerContainer, fadeInUp, viewportConfig } from "@/lib/animations";
import { cn } from "@/lib/utils";

const eventTypes: EventType[] = ["workshop", "fundraiser", "community", "wellness", "support"];

export function EventsContent() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedType, setSelectedType] = useState<EventType | "all">("all");
  const [viewMode, setViewMode] = useState<"calendar" | "list">("calendar");

  const filteredEvents = useMemo(() => {
    return events.filter(
      (event) => selectedType === "all" || event.type === selectedType
    );
  }, [selectedType]);

  const daysInMonth = useMemo(() => {
    const start = startOfMonth(currentMonth);
    const end = endOfMonth(currentMonth);
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  // Get events for a specific day
  const getEventsForDay = (day: Date) => {
    return filteredEvents.filter((event) =>
      isSameDay(parseISO(event.date), day)
    );
  };

  // Calculate starting day offset (Sunday = 0)
  const startDayOffset = startOfMonth(currentMonth).getDay();

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 gradient-hero overflow-hidden">
        <BlobDecorator position="top-right" color="var(--color-secondary-100)" size="md" />
        <BlobDecorator position="bottom-left" color="var(--color-primary-100)" size="sm" />

        <div className="container-base relative z-10">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial="initial"
            animate="animate"
            variants={staggerContainer}
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-surface)] shadow-[var(--shadow-md)] text-[var(--color-secondary-600)] text-sm font-medium mb-6"
            >
              <Calendar className="w-4 h-4" />
              Join Our Community
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-[var(--font-lora)] text-4xl md:text-5xl font-semibold text-[var(--color-text-primary)] mb-6"
            >
              Events Calendar
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto"
            >
              From educational workshops to wellness sessions and community
              gatherings, find events that support your journey.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Calendar Section */}
      <Section background="surface" paddingY="lg">
        {/* Controls */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          {/* Event Type Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setSelectedType("all")}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-colors",
                selectedType === "all"
                  ? "bg-[var(--color-text-primary)] text-white"
                  : "bg-[var(--color-border-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
              )}
            >
              All Events
            </button>
            {eventTypes.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-sm font-medium transition-colors capitalize",
                  selectedType === type
                    ? "bg-[var(--color-primary-500)] text-white"
                    : "bg-[var(--color-border-light)] text-[var(--color-text-secondary)] hover:bg-[var(--color-border)]"
                )}
              >
                {type}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 bg-[var(--color-border-light)] p-1 rounded-[var(--radius-lg)]">
            <button
              onClick={() => setViewMode("calendar")}
              className={cn(
                "p-2 rounded-[var(--radius-md)] transition-colors",
                viewMode === "calendar"
                  ? "bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              )}
              aria-label="Calendar view"
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={cn(
                "p-2 rounded-[var(--radius-md)] transition-colors",
                viewMode === "list"
                  ? "bg-[var(--color-surface)] shadow-[var(--shadow-sm)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              )}
              aria-label="List view"
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {viewMode === "calendar" ? (
          <div className="bg-[var(--color-surface)] rounded-[var(--radius-2xl)] shadow-[var(--shadow-lg)] overflow-hidden">
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-4 md:p-6 bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-accent-500)]">
              <button
                onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Previous month"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <h2 className="text-xl md:text-2xl font-semibold text-white">
                {format(currentMonth, "MMMM yyyy")}
              </h2>

              <button
                onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                className="p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Next month"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Day Headers */}
            <div className="grid grid-cols-7 bg-[var(--color-border-light)]">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div
                  key={day}
                  className="p-2 md:p-3 text-center text-sm font-medium text-[var(--color-text-muted)]"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7">
              {/* Empty cells for offset */}
              {Array.from({ length: startDayOffset }).map((_, index) => (
                <div
                  key={`empty-${index}`}
                  className="min-h-[80px] md:min-h-[100px] p-2 border-t border-r border-[var(--color-border-light)] bg-[var(--color-border-light)]/30"
                />
              ))}

              {/* Days */}
              {daysInMonth.map((day) => {
                const dayEvents = getEventsForDay(day);
                const isCurrentDay = isToday(day);

                return (
                  <div
                    key={day.toISOString()}
                    className={cn(
                      "min-h-[80px] md:min-h-[100px] p-2 border-t border-r border-[var(--color-border-light)]",
                      "hover:bg-[var(--color-primary-50)]/50 transition-colors"
                    )}
                  >
                    <div
                      className={cn(
                        "w-7 h-7 rounded-full flex items-center justify-center text-sm mb-1",
                        isCurrentDay
                          ? "bg-[var(--color-primary-500)] text-white font-semibold"
                          : "text-[var(--color-text-secondary)]"
                      )}
                    >
                      {format(day, "d")}
                    </div>

                    {/* Event Dots */}
                    <div className="space-y-1">
                      {dayEvents.slice(0, 2).map((event) => (
                        <div
                          key={event.id}
                          className="text-xs truncate px-1.5 py-0.5 rounded bg-[var(--color-primary-100)] text-[var(--color-primary-700)]"
                        >
                          {event.title}
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <div className="text-xs text-[var(--color-text-muted)] px-1.5">
                          +{dayEvents.length - 2} more
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* List View */
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={viewportConfig}
          >
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </motion.div>
        )}
      </Section>

      {/* Upcoming Events */}
      <Section background="default" paddingY="lg">
        <SectionHeader
          subtitle="Coming Up"
          title="Featured Events"
          description="Don't miss these upcoming opportunities to learn, connect, and grow."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
        >
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </motion.div>
      </Section>
    </>
  );
}
