"use client";

import { motion } from "motion/react";
import {
  Rocket,
  Brain,
  Code2,
  GitBranch,
  BarChart3,
  Trophy,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { type ReactNode } from "react";

interface WorkItem {
  icon: ReactNode;
  title: string;
  description: string;
}

const workItems: WorkItem[] = [
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "AvasPlot",
    description: "Building and scaling the real estate technology platform",
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI Money Mentor",
    description: "Developing AI-powered financial guidance tools",
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Full Stack Development",
    description: "Building modern web and mobile applications",
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "Open Source",
    description: "Contributing to open source projects",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Data Science",
    description: "Learning advanced data analytics and ML",
  },
  {
    icon: <Trophy className="w-6 h-6" />,
    title: "Hackathons",
    description: "Competing in national hackathons and coding challenges",
  },
  {
    icon: <Lightbulb className="w-6 h-6" />,
    title: "Innovation",
    description: "Exploring emerging technologies and building MVPs",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Startup Growth",
    description: "Growing AvasPlot's user base and features",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export default function CurrentWorkSection() {
  return (
    <section id="current" className="section-padding relative overflow-hidden">
      {/* Background orbs */}
      <div className="gradient-orb gradient-orb-secondary w-[400px] h-[400px] -top-32 right-0 absolute" />
      <div className="gradient-orb gradient-orb-primary w-[300px] h-[300px] bottom-0 -left-20 absolute" />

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
            <span className="gradient-text">What I&apos;m Working On</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Current projects and areas of focus that keep me busy
          </p>
        </motion.div>

        {/* Work items grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {workItems.map((item) => (
            <motion.div
              key={item.title}
              variants={cardVariants}
              className="glass-card-hover p-6 group"
            >
              {/* Active indicator */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="flex items-center gap-2">
                  <div className="pulse-dot" />
                  <span className="text-xs text-green-400 font-medium">
                    Active
                  </span>
                </div>
              </div>

              {/* Content */}
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
