"use client";

import { motion } from "motion/react";
import {
  Mail,
  Phone,
  Globe,
  ArrowUp,
  Heart,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const quickLinks = [
  { label: "Projects", href: "#projects" },
  { label: "GitHub", href: "#github" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: FaGithub,
    href: "https://github.com/pradyumnashukla08",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    href: "https://www.linkedin.com/in/pradyumna-shukla/",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:pradyumnashukla08@gmail.com",
    label: "Email",
  },
  {
    icon: Phone,
    href: "tel:+919224820095",
    label: "Phone",
  },
  {
    icon: Globe,
    href: "https://avasplot.in",
    label: "AvasPlot",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="relative border-t border-white/[0.06]">
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] mb-2">
                <span className="gradient-text">Pradyumna Shukla</span>
              </h3>
              <p className="text-white/50 text-sm mb-6 max-w-md">
                Founder @ AvasPlot | Full Stack Developer | AI Enthusiast |
                Computer Engineering Student. Building technology that solves
                real problems.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      social.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={social.label}
                    className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/40 hover:text-white hover:bg-white/[0.08] hover:border-[#7C3AED]/30 transition-all duration-300"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/30 mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Startup */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white/30 mb-4">
                Startup
              </h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="https://avasplot.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                  >
                    AvasPlot Website
                  </a>
                </li>
                <li>
                  <a
                    href="https://tinyurl.com/AvasplotApp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                  >
                    AvasPlot App
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/pradyumnashukla08"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                  >
                    GitHub Profile
                  </a>
                </li>
                <li>
                  <a
                    href="/Pradyumna_Shukla_Resume.pdf"
                    download
                    className="text-white/40 hover:text-white/80 text-sm transition-colors duration-300"
                  >
                    Download Resume
                  </a>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-sm flex items-center gap-1.5">
            © {new Date().getFullYear()} Pradyumna Shukla. Built with{" "}
            <Heart size={14} className="text-[#7C3AED] fill-[#7C3AED]" /> and
            Next.js
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-white/25 hover:text-white/60 text-sm transition-colors duration-300"
            aria-label="Back to top"
          >
            Back to top
            <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/[0.04] group-hover:bg-white/[0.08] border border-white/[0.06] group-hover:border-white/[0.1] transition-all duration-300 group-hover:-translate-y-1">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
