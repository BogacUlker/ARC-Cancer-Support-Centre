import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md";
}

const variantStyles = {
  default: "bg-[var(--color-border-light)] text-[var(--color-text-secondary)]",
  primary: "bg-[var(--color-primary-100)] text-[var(--color-primary-700)]",
  secondary: "bg-[var(--color-secondary-100)] text-[var(--color-secondary-700)]",
  success: "bg-green-100 text-green-700",
  warning: "bg-amber-100 text-amber-700",
  error: "bg-red-100 text-red-700",
  info: "bg-[var(--color-accent-100)] text-[var(--color-accent-700)]",
};

const sizeStyles = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-2.5 py-1 text-sm",
};

export function Badge({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

// Event type badge with icon
export interface EventBadgeProps extends BadgeProps {
  eventType: "workshop" | "fundraiser" | "community" | "wellness" | "support";
}

const eventTypeConfig = {
  workshop: { label: "Workshop", variant: "info" as const },
  fundraiser: { label: "Fundraiser", variant: "primary" as const },
  community: { label: "Community", variant: "secondary" as const },
  wellness: { label: "Wellness", variant: "success" as const },
  support: { label: "Support", variant: "warning" as const },
};

export function EventBadge({ eventType, className, ...props }: EventBadgeProps) {
  const config = eventTypeConfig[eventType];

  return (
    <Badge variant={config.variant} className={className} {...props}>
      {config.label}
    </Badge>
  );
}

// Resource type badge
export interface ResourceBadgeProps extends BadgeProps {
  resourceType: "article" | "guide" | "video" | "podcast" | "external";
}

const resourceTypeConfig = {
  article: { label: "Article", variant: "primary" as const },
  guide: { label: "Guide", variant: "info" as const },
  video: { label: "Video", variant: "secondary" as const },
  podcast: { label: "Podcast", variant: "warning" as const },
  external: { label: "External", variant: "default" as const },
};

export function ResourceBadge({ resourceType, className, ...props }: ResourceBadgeProps) {
  const config = resourceTypeConfig[resourceType];

  return (
    <Badge variant={config.variant} className={className} {...props}>
      {config.label}
    </Badge>
  );
}
