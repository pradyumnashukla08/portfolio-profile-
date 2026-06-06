"use client";

import { motion } from "motion/react";
import { Code2, Brain, TrendingUp } from "lucide-react";
import { type ReactNode } from "react";

interface SkillCategory {
  title: string;
  icon: ReactNode;
  color: string;
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    title: "Programming & Development",
    icon: <Code2 className="w-6 h-6" />,
    color: "#7C3AED",
    skills: [
      "Python",
      "Java",
      "JavaScript",
      "React.js",
      "Next.js",
      "HTML",
      "CSS",
      "React Native",
      "Flutter",
      "Dart",
      "Appwrite",
      "Supabase",
      "Firebase",
      "Git",
      "GitHub",
      "DSA",
      "OOP",
    ],
  },
  {
    title: "AI & Data",
    icon: <Brain className="w-6 h-6" />,
    color: "#3B82F6",
    skills: [
      "Machine Learning",
      "Prompt Engineering",
      "Data Analytics",
      "AI Applications",
      "Data Structures & Algorithms",
    ],
  },
  {
    title: "Business & Product",
    icon: <TrendingUp className="w-6 h-6" />,
    color: "#A855F7",
    skills: [
      "Startup Building",
      "Product Development",
      "Business Strategy",
      "Real Estate Technology",
      "Problem Solving",
      "Team Collaboration",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const skillVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.3,
    },
  },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background orbs */}
      <div className="gradient-orb gradient-orb-primary w-[400px] h-[400px] -top-40 -right-40 absolute" />
      <div className="gradient-orb gradient-orb-secondary w-[300px] h-[300px] bottom-20 -left-32 absolute" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Technologies and domains I work with to build impactful solutions
          </p>
        </motion.div>

        {/* Category cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {categories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass-card p-6 md:p-8 relative overflow-hidden"
              style={{ borderTop: `4px solid ${category.color}` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${category.color}20` }}
                >
                  <span style={{ color: category.color }}>{category.icon}</span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-text-primary">
                  {category.title}
                </h3>
              </div>

              {/* Skill pills */}
              <motion.div
                variants={containerVariants}
                className="flex flex-wrap gap-2"
              >
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={skillVariants}
                    className="px-3 py-1.5 text-sm rounded-full bg-white/[0.06] border border-white/[0.08] text-text-secondary hover:text-text-primary hover:bg-white/[0.1] hover:border-white/[0.15] transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
