"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { TeamMember } from "@/types";
import { fadeInUp } from "@/lib/animations";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <motion.div variants={fadeInUp}>
      <Card variant="default" padding="lg" className="text-center">
        {/* Avatar */}
        <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-accent-400)] flex items-center justify-center text-white text-2xl font-semibold">
          {initials}
        </div>

        {/* Name & Role */}
        <h3 className="font-[var(--font-lora)] text-lg font-semibold text-[var(--color-text-primary)]">
          {member.name}
        </h3>
        <p className="text-sm text-[var(--color-primary-600)] font-medium mb-2">
          {member.role}
        </p>

        {/* Type Badge */}
        <div className="mb-3">
          <Badge
            variant={
              member.type === "leadership"
                ? "primary"
                : member.type === "board"
                ? "secondary"
                : "default"
            }
            size="sm"
          >
            {member.type.charAt(0).toUpperCase() + member.type.slice(1)}
          </Badge>
        </div>

        {/* Bio */}
        <p className="text-sm text-[var(--color-text-secondary)] line-clamp-3">
          {member.bio}
        </p>
      </Card>
    </motion.div>
  );
}
