"use client";

import { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { cardHover } from "@/lib/animations";

export interface CardProps extends HTMLMotionProps<"div"> {
  variant?: "default" | "elevated" | "interactive" | "outline";
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      padding = "md",
      hover = true,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      "rounded-[var(--radius-xl)] overflow-hidden",
      "transition-all duration-[var(--transition-base)]"
    );

    const variants = {
      default: cn(
        "bg-[var(--color-surface)]",
        "shadow-[var(--shadow-md)]"
      ),
      elevated: cn(
        "bg-[var(--color-surface-elevated)]",
        "shadow-[var(--shadow-lg)]"
      ),
      interactive: cn(
        "bg-[var(--color-surface)]",
        "shadow-[var(--shadow-md)]",
        "cursor-pointer"
      ),
      outline: cn(
        "bg-[var(--color-surface)]",
        "border border-[var(--color-border)]"
      ),
    };

    const paddings = {
      none: "",
      sm: "p-4",
      md: "p-6",
      lg: "p-8",
    };

    const isInteractive = variant === "interactive" || hover;

    return (
      <motion.div
        ref={ref}
        className={cn(baseStyles, variants[variant], paddings[padding], className)}
        variants={isInteractive ? cardHover : undefined}
        initial="rest"
        whileHover={isInteractive ? "hover" : undefined}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = "Card";

// Card sub-components
const CardHeader = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5", className)}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

const CardTitle = forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "font-[var(--font-lora)] text-xl font-semibold leading-tight text-[var(--color-text-primary)]",
      className
    )}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

const CardDescription = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-[var(--color-text-secondary)]", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

const CardContent = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("pt-0", className)} {...props} />
));
CardContent.displayName = "CardContent";

const CardFooter = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center pt-4", className)}
    {...props}
  />
));
CardFooter.displayName = "CardFooter";

const CardImage = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { src?: string; alt?: string }
>(({ className, src, alt, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative w-full aspect-video overflow-hidden", className)}
    {...props}
  >
    {src && (
      <img
        src={src}
        alt={alt || ""}
        className="w-full h-full object-cover"
      />
    )}
  </div>
));
CardImage.displayName = "CardImage";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  CardImage,
};
