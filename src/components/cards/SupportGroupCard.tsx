"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  HandHeart,
  Users,
  Sun,
  Compass,
  Heart,
  Clock,
  Video,
  MapPin,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { SupportGroup, GroupType } from "@/types";
import { fadeInUp } from "@/lib/animations";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "heart-pulse": HeartPulse,
  "hand-holding-heart": HandHeart,
  users: Users,
  sun: Sun,
  compass: Compass,
  heart: Heart,
};

const typeColors: Record<GroupType, string> = {
  "cancer-specific": "var(--color-primary-500)",
  caregivers: "var(--color-accent-500)",
  "young-adults": "var(--color-secondary-600)",
  survivors: "var(--color-success-dark)",
  "newly-diagnosed": "var(--color-warning-dark)",
  bereavement: "var(--color-primary-700)",
};

const typeBgColors: Record<GroupType, string> = {
  "cancer-specific": "var(--color-primary-50)",
  caregivers: "var(--color-accent-50)",
  "young-adults": "var(--color-secondary-50)",
  survivors: "#F0FDF4",
  "newly-diagnosed": "#FFFBEB",
  bereavement: "var(--color-primary-50)",
};

interface SupportGroupCardProps {
  group: SupportGroup;
}

export function SupportGroupCard({ group }: SupportGroupCardProps) {
  const Icon = iconMap[group.icon] || Heart;
  const color = typeColors[group.type];
  const bgColor = typeBgColors[group.type];

  return (
    <motion.div variants={fadeInUp}>
      <Card variant="interactive" padding="lg" className="h-full flex flex-col">
        {/* Icon */}
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
          style={{ backgroundColor: bgColor }}
        >
          <Icon className="w-7 h-7" style={{ color }} />
        </div>

        {/* Content */}
        <h3 className="font-[var(--font-lora)] text-xl font-semibold text-[var(--color-text-primary)] mb-2">
          {group.name}
        </h3>

        <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed flex-1 mb-4">
          {group.description}
        </p>

        {/* Schedule Info */}
        <div className="space-y-2 pt-4 border-t border-[var(--color-border-light)]">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <Clock className="w-4 h-4 text-[var(--color-text-muted)]" />
            <span>
              {group.meetingDay}, {group.meetingTime}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            {group.isVirtual ? (
              <>
                <Video className="w-4 h-4 text-[var(--color-accent-500)]" />
                <span className="text-[var(--color-accent-600)]">
                  Virtual Meeting Available
                </span>
              </>
            ) : (
              <>
                <MapPin className="w-4 h-4 text-[var(--color-text-muted)]" />
                <span className="text-[var(--color-text-secondary)]">
                  In-Person at ARC Centre
                </span>
              </>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
