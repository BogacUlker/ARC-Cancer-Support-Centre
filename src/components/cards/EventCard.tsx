"use client";

import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Video, Users, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { EventBadge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Event } from "@/types";
import { fadeInUp } from "@/lib/animations";
import { formatDate } from "@/lib/utils";

interface EventCardProps {
  event: Event;
  compact?: boolean;
}

export function EventCard({ event, compact = false }: EventCardProps) {
  const eventDate = new Date(event.date);
  const day = eventDate.getDate();
  const month = eventDate.toLocaleDateString("en-US", { month: "short" });

  if (compact) {
    return (
      <motion.div variants={fadeInUp}>
        <Card variant="interactive" padding="md" className="flex items-center gap-4">
          {/* Date Badge */}
          <div className="flex-shrink-0 w-14 h-14 rounded-[var(--radius-lg)] bg-[var(--color-primary-50)] flex flex-col items-center justify-center">
            <span className="text-xs font-medium text-[var(--color-primary-600)] uppercase">
              {month}
            </span>
            <span className="text-xl font-bold text-[var(--color-primary-700)]">
              {day}
            </span>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-[var(--color-text-primary)] truncate">
              {event.title}
            </h4>
            <div className="flex items-center gap-3 mt-1 text-sm text-[var(--color-text-muted)]">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {event.startTime}
              </span>
              <span className="flex items-center gap-1">
                {event.isVirtual ? <Video className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                {event.isVirtual ? "Virtual" : "In-Person"}
              </span>
            </div>
          </div>

          <EventBadge eventType={event.type} size="sm" />
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div variants={fadeInUp}>
      <Card variant="interactive" padding="none" className="h-full flex flex-col overflow-hidden">
        {/* Date Header */}
        <div className="bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-accent-500)] p-4 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-[var(--radius-lg)] bg-white/20 flex flex-col items-center justify-center">
                <span className="text-xs font-medium uppercase">{month}</span>
                <span className="text-lg font-bold">{day}</span>
              </div>
              <div>
                <EventBadge eventType={event.type} size="sm" className="bg-white/20 text-white" />
              </div>
            </div>
            {event.spotsLeft !== undefined && event.capacity && (
              <div className="text-sm text-white/80">
                <Users className="w-4 h-4 inline mr-1" />
                {event.spotsLeft} spots left
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <h3 className="font-[var(--font-lora)] text-xl font-semibold text-[var(--color-text-primary)] mb-2">
            {event.title}
          </h3>

          <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed flex-1 mb-4 line-clamp-2">
            {event.description}
          </p>

          {/* Details */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              <Clock className="w-4 h-4 text-[var(--color-text-muted)]" />
              <span>
                {event.startTime} - {event.endTime}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
              {event.isVirtual ? (
                <>
                  <Video className="w-4 h-4 text-[var(--color-accent-500)]" />
                  <span>{event.location}</span>
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4 text-[var(--color-text-muted)]" />
                  <span>{event.location}</span>
                </>
              )}
            </div>
          </div>

          {/* CTA */}
          <Button
            variant="primary"
            size="sm"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            fullWidth
          >
            Register Now
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
