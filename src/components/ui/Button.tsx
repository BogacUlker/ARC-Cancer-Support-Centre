"use client";

import { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonPress } from "@/lib/animations";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "cta";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      children,
      fullWidth = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles = cn(
      "inline-flex items-center justify-center gap-2 font-medium",
      "rounded-[var(--radius-lg)] transition-colors duration-[var(--transition-fast)]",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-400)] focus-visible:ring-offset-2",
      "disabled:opacity-60 disabled:cursor-not-allowed"
    );

    const variants = {
      primary: cn(
        "bg-[var(--color-primary-600)] text-white",
        "hover:bg-[var(--color-primary-700)]",
        "active:bg-[var(--color-primary-800)]"
      ),
      secondary: cn(
        "bg-[var(--color-secondary-400)] text-[var(--color-text-primary)]",
        "hover:bg-[var(--color-secondary-500)]",
        "active:bg-[var(--color-secondary-600)]"
      ),
      ghost: cn(
        "bg-transparent text-[var(--color-text-primary)]",
        "hover:bg-[var(--color-border-light)]",
        "active:bg-[var(--color-border)]"
      ),
      outline: cn(
        "bg-transparent border-2 border-[var(--color-primary-500)] text-[var(--color-primary-600)]",
        "hover:bg-[var(--color-primary-50)]",
        "active:bg-[var(--color-primary-100)]"
      ),
      cta: cn(
        "bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-accent-400)] text-white",
        "hover:from-[var(--color-primary-600)] hover:to-[var(--color-accent-500)]",
        "shadow-md hover:shadow-lg"
      ),
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-5 py-2.5 text-base",
      lg: "px-7 py-3.5 text-lg",
    };

    return (
      <motion.button
        ref={ref}
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        disabled={disabled || isLoading}
        variants={buttonPress}
        initial="rest"
        whileHover={!disabled && !isLoading ? "hover" : undefined}
        whileTap={!disabled && !isLoading ? "tap" : undefined}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
        ) : (
          leftIcon
        )}
        <span>{children}</span>
        {!isLoading && rightIcon}
      </motion.button>
    );
  }
);

Button.displayName = "Button";

export { Button };

// Link-styled button for navigation
export interface LinkButtonProps extends ButtonProps {
  href: string;
}

export function LinkButton({
  href,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <motion.a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium",
        "rounded-[var(--radius-lg)] transition-colors duration-[var(--transition-fast)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-400)] focus-visible:ring-offset-2",
        props.variant === "primary" &&
          "bg-[var(--color-primary-600)] text-white hover:bg-[var(--color-primary-700)]",
        props.variant === "secondary" &&
          "bg-[var(--color-secondary-400)] text-[var(--color-text-primary)] hover:bg-[var(--color-secondary-500)]",
        props.variant === "ghost" &&
          "bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-border-light)]",
        props.variant === "outline" &&
          "bg-transparent border-2 border-[var(--color-primary-500)] text-[var(--color-primary-600)] hover:bg-[var(--color-primary-50)]",
        props.variant === "cta" &&
          "bg-gradient-to-r from-[var(--color-primary-500)] to-[var(--color-accent-400)] text-white hover:from-[var(--color-primary-600)] hover:to-[var(--color-accent-500)] shadow-md hover:shadow-lg",
        props.size === "sm" && "px-3 py-1.5 text-sm",
        props.size === "md" && "px-5 py-2.5 text-base",
        props.size === "lg" && "px-7 py-3.5 text-lg",
        props.fullWidth && "w-full",
        props.className
      )}
      variants={buttonPress}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
    >
      {props.leftIcon}
      <span>{children}</span>
      {props.rightIcon}
    </motion.a>
  );
}
