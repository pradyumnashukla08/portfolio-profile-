"use client";

import { motion } from "motion/react";

const achievements = [
  {
    emoji: "🏆",
    title: "ET Hackathon 2026 Semi-Finalist",
    description:
      "Competed in the Economic Times Hackathon and reached the semi-finals",
  },
  {
    emoji: "🚀",
    title: "Founder of AvasPlot",
    description: "Built a real estate technology platform from scratch",
  },
  {
    emoji: "💼",
    title: "Application Developer at Venture Wolf",
    description:
      "Professional development experience building real-world applications",
  },
  {
    emoji: "☁️",
    title: "AWS Cloud Architecting",
    description:
      "AWS Academy Graduate - Cloud Architecting certification",
  },
  {
    emoji: "🔒",
    title: "Cyber Security Certified",
    description:
      "Certified in cybersecurity fundamentals by Sanfoundry",
  },
  {
    emoji: "🐍",
    title: "Python Developer",
    description: "HackerRank certified Python developer",
  },
  {
    emoji: "💻",
    title: "Full Stack Developer",
    description:
      "Proficient in React, Next.js, Node.js, and modern web technologies",
  },
  {
    emoji: "🎓",
    title: "Computer Engineering",
    description:
      "B.E. Computer Engineering at Universal College of Engineering, CGPA: 8.48",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.55,
    },
  },
};

export default function AchievementsSection() {
  return (
    <section id="achievements" className="section-padding">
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
            Achievements
          </h2>
          <div
            className="mx-auto w-16 h-1 rounded-full"
            style={{
              background: "linear-gradient(90deg, #7C3AED, #3B82F6)",
            }}
          />
        </motion.div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {achievements.map((achievement) => (
            <motion.article
              key={achievement.title}
              variants={cardVariants}
              className="glass-card-hover relative overflow-hidden p-6 sm:p-7 group"
              aria-label={achievement.title}
            >
              {/* Shimmer overlay */}
              <div
                className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                aria-hidden="true"
              />

              {/* Content */}
              <div className="relative z-10">
                {/* Emoji icon */}
                <span
                  className="block text-[40px] leading-none mb-4"
                  role="img"
                  aria-hidden="true"
                >
                  {achievement.emoji}
                </span>

                {/* Title */}
                <h3
                  className="text-lg sm:text-xl font-semibold text-white mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {achievement.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: "#94A3B8" }}
                >
                  {achievement.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
