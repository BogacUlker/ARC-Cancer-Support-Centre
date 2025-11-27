import Link from "next/link";
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { Container } from "./Container";

const footerLinks = {
  support: {
    title: "Get Support",
    links: [
      { label: "Support Groups", href: "/support-groups" },
      { label: "Resources Library", href: "/resources" },
      { label: "Events Calendar", href: "/events" },
      { label: "Crisis Helpline", href: "tel:1-800-ARC-HOPE" },
    ],
  },
  about: {
    title: "About Us",
    links: [
      { label: "Our Mission", href: "/about" },
      { label: "Our Team", href: "/about#team" },
      { label: "Careers", href: "/about#careers" },
      { label: "Press", href: "/about#press" },
    ],
  },
  involved: {
    title: "Get Involved",
    links: [
      { label: "Donate", href: "/donate" },
      { label: "Volunteer", href: "/about#volunteer" },
      { label: "Fundraise", href: "/events" },
      { label: "Partner With Us", href: "/about#partners" },
    ],
  },
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-text-primary)] text-white">
      {/* Main Footer */}
      <div className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-primary-400)] to-[var(--color-accent-400)] flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" fill="white" />
                </div>
                <div className="flex flex-col">
                  <span className="font-[var(--font-lora)] text-xl font-semibold">
                    ARC
                  </span>
                  <span className="text-xs text-white/70 -mt-1">
                    Cancer Support Centre
                  </span>
                </div>
              </Link>

              <p className="text-white/80 mb-6 max-w-sm">
                Providing compassionate support, resources, and community for
                cancer patients and their families since 1995.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <a
                  href="tel:1-800-ARC-HOPE"
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>1-800-ARC-HOPE (24/7)</span>
                </a>
                <a
                  href="mailto:support@arccancer.org"
                  className="flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>support@arccancer.org</span>
                </a>
                <div className="flex items-start gap-2 text-white/80">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    123 Hope Street
                    <br />
                    Anytown, ST 12345
                  </span>
                </div>
              </div>
            </div>

            {/* Links Columns */}
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h3 className="font-[var(--font-lora)] font-semibold mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/70 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-white/60">
                <span>Join our newsletter for updates</span>
              </div>
            </div>
          </div>
        </Container>
      </div>

      {/* Bottom Bar */}
      <div className="bg-black/20 py-4">
        <Container>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60">
            <p>&copy; {new Date().getFullYear()} ARC Cancer Support Centre. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link href="/accessibility" className="hover:text-white transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
