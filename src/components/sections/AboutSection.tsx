"use client";

import { motion } from "motion/react";

const stats = [
  { value: "3+", label: "Years of Coding" },
  { value: "12+", label: "Projects Built" },
  { value: "10+", label: "Technologies" },
  { value: "8.48", label: "CGPA" },
];

function HighlightedText({
  children,
  gradient = false,
}: {
  children: React.ReactNode;
  gradient?: boolean;
}) {
  if (gradient) {
    return <span className="gradient-text font-semibold">{children}</span>;
  }
  return (
    <span className="font-semibold" style={{ color: "#7C3AED" }}>
      {children}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const statCardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, }}
          className="text-center mb-16 md:mb-20"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            About Me
          </h2>
          <div
            className="mx-auto w-16 h-1 rounded-full"
            style={{
              background: "linear-gradient(90deg, #7C3AED, #3B82F6)",
            }}
          />
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left: Bio text */}
          <motion.div
            className="lg:col-span-3"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="space-y-5">
              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "#CBD5E1" }}
              >
                I am Pradyumna Shukla, a{" "}
                <HighlightedText>Computer Engineering</HighlightedText> student
                at Universal College of Engineering (CGPA: 8.48), entrepreneur,
                and full-stack developer based in Mumbai.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "#CBD5E1" }}
              >
                I specialize in building web applications, mobile applications,
                AI-powered systems, and innovative digital products.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "#CBD5E1" }}
              >
                As the founder of{" "}
                <HighlightedText gradient>AvasPlot</HighlightedText>, I am
                focused on using technology to improve how people discover and
                evaluate real estate opportunities.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "#CBD5E1" }}
              >
                My interests span software engineering,{" "}
                <HighlightedText>artificial intelligence</HighlightedText>, data
                science, fintech, real estate technology, and{" "}
                <HighlightedText gradient>startup development</HighlightedText>.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: "#CBD5E1" }}
              >
                I enjoy transforming ideas into practical products that create
                measurable value.
              </motion.p>
            </div>
          </motion.div>

          {/* Right: Stats grid */}
          <motion.div
            className="lg:col-span-2"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={statCardVariants}
                  className="glass-card-hover p-5 sm:p-6 flex flex-col items-center text-center"
                >
                  <span
                    className="text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-2"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {stat.value}
                  </span>
                  <span
                    className="text-xs sm:text-sm font-medium"
                    style={{ color: "#94A3B8" }}
                  >
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
