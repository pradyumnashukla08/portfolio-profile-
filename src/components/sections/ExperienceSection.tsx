"use client";

import { motion } from "motion/react";
import {
  GraduationCap,
  Code2,
  Rocket,
  Briefcase,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const timelineData: TimelineEntry[] = [
  {
    year: "2023",
    title: "Started B.E. Computer Engineering",
    description:
      "Began Computer Engineering at Universal College of Engineering, Mumbai University",
    icon: GraduationCap,
  },
  {
    year: "2024",
    title: "Python & Full Stack Focus",
    description:
      "Focused on Python Development, built full-stack projects, worked on analytics and data-driven applications",
    icon: Code2,
  },
  {
    year: "2025",
    title: "Founded AvasPlot",
    description:
      "Launched AvasPlot – a real estate technology platform. Developed AI-based applications and real estate solutions",
    icon: Rocket,
  },
  {
    year: "2026",
    title: "Professional Growth",
    description:
      "Application Developer at Venture Wolf. Economic Times Hackathon Semi-Finalist. Building innovative software products",
    icon: Briefcase,
  },
  {
    year: "Present",
    title: "Building the Future",
    description:
      "Continuing to build innovative software products, AI-powered solutions, and growing AvasPlot",
    icon: Sparkles,
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background orbs */}
      <div className="gradient-orb gradient-orb-secondary absolute -left-40 top-1/4 h-[400px] w-[400px]" />
      <div className="gradient-orb gradient-orb-primary absolute -right-40 bottom-1/4 h-[350px] w-[350px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, }}
          className="mb-20 text-center"
        >
          <h2 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="gradient-text">Journey</span>
          </h2>
          <p className="mt-4 text-lg text-text-secondary">
            A timeline of milestones that define my path
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center / Left line */}
          <div className="timeline-line" aria-hidden="true" />

          <div className="flex flex-col gap-12 md:gap-16">
            {timelineData.map((entry, index) => {
              const isLeft = index % 2 === 0;
              const Icon = entry.icon;

              return (
                <div
                  key={entry.year}
                  className="relative flex items-start md:items-center"
                >
                  {/* ── Desktop layout ── */}
                  {/* Left-side content (even entries) */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1,
                    }}
                    className={`hidden w-[calc(50%-32px)] md:block ${
                      isLeft ? "" : "order-3"
                    }`}
                  >
                    {isLeft ? (
                      <TimelineCard entry={entry} Icon={Icon} align="right" />
                    ) : (
                      <div />
                    )}
                  </motion.div>

                  {/* Center dot – desktop */}
                  <div className="absolute left-1/2 hidden -translate-x-1/2 md:flex">
                    <div className="timeline-dot" />
                  </div>

                  {/* Right-side content (odd entries) */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.1,
                    }}
                    className={`hidden w-[calc(50%-32px)] md:block ${
                      isLeft ? "order-3" : ""
                    }`}
                  >
                    {!isLeft ? (
                      <TimelineCard entry={entry} Icon={Icon} align="left" />
                    ) : (
                      <div />
                    )}
                  </motion.div>

                  {/* ── Mobile layout ── */}
                  {/* Dot – mobile */}
                  <div
                    className="absolute left-[20px] z-10 flex -translate-x-1/2 md:hidden"
                    aria-hidden="true"
                  >
                    <div className="timeline-dot" />
                  </div>

                  {/* Card – mobile (always right of line) */}
                  <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1,
                    }}
                    className="ml-12 w-full md:hidden"
                  >
                    <TimelineCard entry={entry} Icon={Icon} align="left" />
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Timeline Card ── */
function TimelineCard({
  entry,
  Icon,
  align,
}: {
  entry: TimelineEntry;
  Icon: LucideIcon;
  align: "left" | "right";
}) {
  return (
    <div
      className={`glass-card-hover p-6 ${
        align === "right" ? "text-right" : "text-left"
      }`}
    >
      {/* Year badge */}
      <div
        className={`mb-3 flex ${
          align === "right" ? "justify-end" : "justify-start"
        }`}
      >
        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-1.5 text-xs font-semibold tracking-wider text-white">
          {entry.year}
        </span>
      </div>

      {/* Icon + Title */}
      <div
        className={`mb-2 flex items-center gap-3 ${
          align === "right" ? "flex-row-reverse" : ""
        }`}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5">
          <Icon className="h-5 w-5 text-accent" />
        </div>
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {entry.title}
        </h3>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-text-secondary">
        {entry.description}
      </p>
    </div>
  );
}
