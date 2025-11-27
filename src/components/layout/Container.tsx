import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  as?: "div" | "section" | "article" | "main" | "aside";
}

const sizeClasses = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-[1440px]",
};

export function Container({
  children,
  className,
  size = "xl",
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "w-full mx-auto px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Component>
  );
}

// Section wrapper with padding
interface SectionProps extends ContainerProps {
  id?: string;
  background?: "default" | "surface" | "primary" | "secondary" | "gradient";
  paddingY?: "sm" | "md" | "lg" | "xl";
}

const backgroundClasses = {
  default: "bg-[var(--color-background)]",
  surface: "bg-[var(--color-surface)]",
  primary: "bg-[var(--color-primary-50)]",
  secondary: "bg-[var(--color-secondary-50)]",
  gradient: "gradient-hero",
};

const paddingYClasses = {
  sm: "py-8 md:py-12",
  md: "py-12 md:py-16",
  lg: "py-16 md:py-24",
  xl: "py-20 md:py-32",
};

export function Section({
  children,
  className,
  id,
  size = "xl",
  background = "default",
  paddingY = "lg",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(backgroundClasses[background], paddingYClasses[paddingY])}
    >
      <Container size={size} className={className}>
        {children}
      </Container>
    </section>
  );
}
