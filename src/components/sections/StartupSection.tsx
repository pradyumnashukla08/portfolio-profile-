"use client";

import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const techStack = ["React Native", "Appwrite", "Next.js", "Python"];

export default function StartupSection() {
  return (
    <section id="startup" className="section-padding relative overflow-hidden">
      {/* Background orbs */}
      <div className="gradient-orb gradient-orb-primary absolute -right-32 top-20 h-[500px] w-[500px]" />
      <div className="gradient-orb gradient-orb-accent absolute -left-40 bottom-0 h-[400px] w-[400px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, }}
          className="mb-16 text-center"
        >
          <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Startup I&apos;m{" "}
            <span className="gradient-text">Building</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            Turning ideas into products that make a difference
          </p>
        </motion.div>

        {/* Showcase Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, }}
          className="glass-card group relative p-8 transition-all duration-500 hover:border-primary/30 hover:shadow-[0_8px_40px_rgba(124,58,237,0.18)] lg:p-12"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:gap-14">
            {/* ── Left Content ── */}
            <div className="flex flex-1 flex-col justify-center">
              {/* Badge */}
              <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-text-secondary">
                🚀 Live Product
              </span>

              {/* Title */}
              <h3 className="gradient-text font-heading text-4xl font-bold tracking-tight sm:text-5xl">
                AvasPlot
              </h3>

              {/* Description */}
              <p className="mt-5 max-w-lg text-base leading-relaxed text-text-secondary sm:text-lg">
                AvasPlot is a real estate technology platform focused on helping
                users discover verified land and plot opportunities. The platform
                simplifies property discovery through technology, transparency,
                and user-friendly experiences.
              </p>

              {/* Tech Stack */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-text-secondary backdrop-blur-sm transition-colors hover:border-primary/30 hover:text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://avasplot.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient relative z-10 inline-flex items-center gap-2"
                  aria-label="Visit AvasPlot website"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Visit Website
                  </span>
                </a>

                <a
                  href="https://github.com/pradyumnashukla08"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2"
                  aria-label="View Pradyumna's GitHub profile"
                >
                  <FaGithub size={18} />
                  View on GitHub
                </a>
              </div>
            </div>

            {/* ── Right: Mock Browser ── */}
            <div className="flex flex-1 items-center justify-center">
              <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-2xl backdrop-blur-md lg:max-w-lg">
                {/* Browser chrome bar */}
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
                    <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                    <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                  </div>
                  <div className="ml-3 flex-1 rounded-md bg-white/[0.06] px-3 py-1 text-xs text-text-muted">
                    avasplot.in
                  </div>
                </div>

                {/* Browser body – gradient placeholder mockup */}
                <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B0F19] via-[#121829] to-[#0B0F19] p-6">
                  {/* Decorative gradient glow */}
                  <div className="absolute -top-12 right-0 h-40 w-40 rounded-full bg-primary/20 blur-[60px]" />
                  <div className="absolute -bottom-12 left-0 h-40 w-40 rounded-full bg-secondary/20 blur-[60px]" />

                  {/* Logo text */}
                  <span className="gradient-text relative z-10 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                    AvasPlot
                  </span>
                  <p className="relative z-10 mt-2 text-xs text-text-muted">
                    Real Estate Technology Platform
                  </p>

                  {/* Mock UI elements */}
                  <div className="relative z-10 mt-6 grid w-full max-w-[280px] grid-cols-2 gap-3">
                    {/* Mock card 1 */}
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                      <div className="mb-2 h-2 w-3/4 rounded bg-white/10" />
                      <div className="h-2 w-1/2 rounded bg-white/[0.06]" />
                      <div className="mt-3 h-8 w-full rounded-lg bg-gradient-to-r from-primary/20 to-secondary/20" />
                    </div>
                    {/* Mock card 2 */}
                    <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                      <div className="mb-2 h-2 w-2/3 rounded bg-white/10" />
                      <div className="h-2 w-1/3 rounded bg-white/[0.06]" />
                      <div className="mt-3 h-8 w-full rounded-lg bg-gradient-to-r from-secondary/20 to-accent/20" />
                    </div>
                    {/* Mock wide card */}
                    <div className="col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.03] p-3">
                      <div className="flex gap-3">
                        <div className="h-10 w-10 shrink-0 rounded-lg bg-gradient-to-br from-primary/25 to-secondary/25" />
                        <div className="flex-1 space-y-2">
                          <div className="h-2 w-3/4 rounded bg-white/10" />
                          <div className="h-2 w-1/2 rounded bg-white/[0.06]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
