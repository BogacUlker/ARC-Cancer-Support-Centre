"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Heart, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "./Container";
import { useScrollDirection } from "@/hooks/useScrollAnimation";
import { slideInFromRight } from "@/lib/animations";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Support Groups", href: "/support-groups" },
  { label: "Resources", href: "/resources" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const scrollDirection = useScrollDirection();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };

    if (isMenuOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[var(--color-primary-600)] text-white py-2 text-sm">
        <Container>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a
                href="tel:1-800-ARC-HOPE"
                className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>1-800-ARC-HOPE</span>
              </a>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              <span>24/7 Support Available</span>
            </div>
          </div>
        </Container>
      </div>

      {/* Main Header */}
      <motion.header
        className={cn(
          "sticky top-0 z-[var(--z-sticky)] transition-all duration-300",
          isScrolled
            ? "bg-[var(--color-surface)]/95 backdrop-blur-md shadow-[var(--shadow-md)]"
            : "bg-[var(--color-surface)]",
          scrollDirection === "down" && isScrolled && "-translate-y-full"
        )}
        initial={{ y: 0 }}
        animate={{ y: scrollDirection === "down" && isScrolled ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <Container>
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="ARC Cancer Support Centre - Home"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-accent-400)] flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <Heart className="w-5 h-5 md:w-6 md:h-6 text-white" fill="white" />
              </div>
              <div className="flex flex-col">
                <span className="font-[var(--font-lora)] text-xl md:text-2xl font-semibold text-[var(--color-text-primary)]">
                  ARC
                </span>
                <span className="text-[10px] md:text-xs text-[var(--color-text-secondary)] -mt-1 hidden sm:block">
                  Cancer Support Centre
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 text-[var(--color-text-secondary)] font-medium",
                    "hover:text-[var(--color-primary-600)] transition-colors",
                    "relative group"
                  )}
                >
                  {item.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[var(--color-primary-500)] transition-all duration-200 group-hover:w-4/5" />
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="outline" size="sm">
                Get Support
              </Button>
              <Button variant="cta" size="sm" leftIcon={<Heart className="w-4 h-4" />}>
                Donate
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 -mr-2 text-[var(--color-text-primary)]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </nav>
        </Container>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-[calc(var(--z-modal)-1)] lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              id="mobile-menu"
              className="fixed top-0 right-0 bottom-0 w-[280px] bg-[var(--color-surface)] z-[var(--z-modal)] lg:hidden shadow-xl"
              variants={slideInFromRight}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              <div className="flex flex-col h-full">
                {/* Menu Header */}
                <div className="flex items-center justify-between p-4 border-b border-[var(--color-border)]">
                  <span className="font-[var(--font-lora)] text-lg font-semibold">
                    Menu
                  </span>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 -mr-2"
                    aria-label="Close menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Menu Items */}
                <nav className="flex-1 overflow-y-auto p-4">
                  <ul className="space-y-1">
                    {navItems.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="block px-4 py-3 rounded-[var(--radius-lg)] text-[var(--color-text-primary)] hover:bg-[var(--color-primary-50)] hover:text-[var(--color-primary-600)] transition-colors"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Menu Footer */}
                <div className="p-4 border-t border-[var(--color-border)] space-y-3">
                  <Button variant="outline" fullWidth>
                    Get Support
                  </Button>
                  <Button
                    variant="cta"
                    fullWidth
                    leftIcon={<Heart className="w-4 h-4" />}
                  >
                    Donate
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
