"use client";

import { useEffect, useState } from "react";

/**
 * Hook to detect user's reduced motion preference
 * Returns true if the user prefers reduced motion
 */
export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check if window is available (client-side)
    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Set initial value
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes
    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return prefersReducedMotion;
}

/**
 * Returns animation properties based on reduced motion preference
 * Use this to conditionally apply animations
 */
export function useAnimationConfig() {
  const prefersReducedMotion = useReducedMotion();

  return {
    // For Framer Motion
    animate: prefersReducedMotion ? {} : undefined,
    transition: prefersReducedMotion ? { duration: 0 } : undefined,

    // Boolean for conditional rendering
    shouldAnimate: !prefersReducedMotion,

    // CSS class helper
    animationClass: prefersReducedMotion ? "motion-reduce" : "motion-safe",
  };
}
