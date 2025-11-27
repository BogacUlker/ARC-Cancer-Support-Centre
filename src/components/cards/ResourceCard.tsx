"use client";

import { motion } from "framer-motion";
import { Clock, ArrowRight, ExternalLink, FileText, BookOpen, Video, Headphones } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ResourceBadge } from "@/components/ui/Badge";
import { Resource, ResourceType } from "@/types";
import { fadeInUp } from "@/lib/animations";

const typeIcons: Record<ResourceType, React.ComponentType<{ className?: string }>> = {
  article: FileText,
  guide: BookOpen,
  video: Video,
  podcast: Headphones,
  external: ExternalLink,
};

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  const Icon = typeIcons[resource.type];

  return (
    <motion.div variants={fadeInUp}>
      <Card variant="interactive" padding="none" className="h-full flex flex-col overflow-hidden">
        {/* Header with icon background */}
        <div className="relative h-32 bg-gradient-to-br from-[var(--color-primary-50)] to-[var(--color-accent-50)] flex items-center justify-center">
          <Icon className="w-12 h-12 text-[var(--color-primary-400)]" />
          <div className="absolute top-4 right-4">
            <ResourceBadge resourceType={resource.type} size="sm" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="mb-2 text-xs text-[var(--color-text-muted)] uppercase tracking-wide">
            {resource.category}
          </div>

          <h3 className="font-[var(--font-lora)] text-lg font-semibold text-[var(--color-text-primary)] mb-2 line-clamp-2">
            {resource.title}
          </h3>

          <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed flex-1 line-clamp-3 mb-4">
            {resource.excerpt}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border-light)]">
            {resource.readingTime && (
              <div className="flex items-center gap-1 text-sm text-[var(--color-text-muted)]">
                <Clock className="w-4 h-4" />
                <span>{resource.readingTime} min</span>
              </div>
            )}

            <div className="flex items-center gap-1 text-sm font-medium text-[var(--color-primary-600)]">
              <span>{resource.type === "external" ? "Visit" : "Read"}</span>
              {resource.type === "external" ? (
                <ExternalLink className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
