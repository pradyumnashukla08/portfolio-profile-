"use client";

import { motion } from "motion/react";
import Image from "next/image";
import TypingAnimation from "@/components/TypingAnimation";
import { ArrowDown, ExternalLink, Download, Mail } from "lucide-react";

const typingTexts = [
  "Founder @ AvasPlot",
  "Full Stack Developer",
  "AI Enthusiast",
  "Computer Engineer",
  "Application Developer",
  "Startup Builder",
];

const floatingSnippets = [
  { text: "<Developer />", x: "-left-6 top-8", delay: 0, rotate: -6 },
  { text: "git commit -m", x: "-right-4 top-24", delay: 0.3, rotate: 4 },
  { text: "npm run build", x: "-left-4 bottom-28", delay: 0.6, rotate: -3 },
  { text: "async/await", x: "-right-6 bottom-12", delay: 0.9, rotate: 5 },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.4,
    },
  },
};

const snippetVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: (delay: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.6,
      delay: 0.8 + delay,
    },
  }),
};

export default function HeroSection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background gradient orbs */}
      <div className="gradient-orb gradient-orb-primary w-[500px] h-[500px] -top-40 -left-40" />
      <div className="gradient-orb gradient-orb-secondary w-[450px] h-[450px] -bottom-32 -right-32" />
      <div className="gradient-orb gradient-orb-accent w-[350px] h-[350px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1"
          >
            {/* Availability Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-violet-500/10 text-violet-300 border border-violet-500/20 mb-6">
                <span className="pulse-dot" />
                🚀 Available for opportunities
              </span>
            </motion.div>

            {/* Name */}
            <motion.p
              variants={itemVariants}
              className="font-heading text-lg sm:text-xl font-bold tracking-widest gradient-text mb-2"
            >
              PRADYUMNA SHUKLA
            </motion.p>

            {/* Typing Animation */}
            <motion.div
              variants={itemVariants}
              className="text-text-secondary font-mono text-sm sm:text-base mb-6 h-6"
            >
              <TypingAnimation
                texts={typingTexts}
                typingSpeed={70}
                deletingSpeed={35}
                pauseTime={2200}
              />
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-white mb-6"
            >
              Building Technology
              <br />
              That Solves{" "}
              <span className="gradient-text">Real Problems.</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-base sm:text-lg leading-relaxed max-w-xl mb-8"
            >
              Founder of{" "}
              <span className="text-violet-400 font-medium">AvasPlot</span>, a
              full-stack developer, and a computer engineering student passionate
              about artificial intelligence, scalable systems, and building
              digital products that create real-world impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="btn-gradient relative z-10 inline-flex items-center gap-2 text-sm sm:text-base"
                aria-label="View Projects"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <ArrowDown size={16} />
                  View Projects
                </span>
              </button>

              <a
                href="https://avasplot.in"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2 text-sm sm:text-base"
                aria-label="Visit AvasPlot website"
              >
                <ExternalLink size={16} />
                Visit AvasPlot
              </a>

              <a
                href="/Pradyumna_Shukla_Resume.pdf"
                download
                className="btn-outline inline-flex items-center gap-2 text-sm sm:text-base"
                aria-label="Download Resume"
              >
                <Download size={16} />
                Download Resume
              </a>

              <button
                onClick={() => scrollTo("contact")}
                className="btn-outline inline-flex items-center gap-2 text-sm sm:text-base"
                aria-label="Contact Me"
              >
                <Mail size={16} />
                Contact Me
              </button>
            </motion.div>
          </motion.div>

          {/* Right Content — Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
          >
            <div className="relative">
              {/* Portrait Image */}
              <div className="hero-image-glow rounded-2xl animate-float">
                <Image
                  src="/images/pradyumna.jpg"
                  alt="Pradyumna Shukla — Founder, Developer & Technology Builder"
                  width={400}
                  height={500}
                  priority
                  quality={100}
                  unoptimized={true}
                  className="rounded-2xl object-cover w-[280px] h-[350px] sm:w-[340px] sm:h-[425px] lg:w-[400px] lg:h-[500px]"
                />
              </div>

              {/* Floating Code Snippets */}
              {floatingSnippets.map((snippet) => (
                <motion.div
                  key={snippet.text}
                  custom={snippet.delay}
                  variants={snippetVariants}
                  initial="hidden"
                  animate="visible"
                  className={`absolute ${snippet.x} hidden sm:block`}
                  style={{ rotate: `${snippet.rotate}deg` }}
                >
                  <div className="glass-card px-3 py-2 animate-float" style={{ animationDelay: `${snippet.delay * 2}s` }}>
                    <span className="font-mono text-xs text-violet-300/80 whitespace-nowrap">
                      {snippet.text}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
