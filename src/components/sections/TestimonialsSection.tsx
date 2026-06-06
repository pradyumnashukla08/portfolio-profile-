"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Pradyumna is an exceptional developer with a keen eye for detail. His work on AvasPlot demonstrates his ability to build products that solve real problems.",
    name: "Tech Mentor",
    role: "Industry Professional",
    initials: "TM",
  },
  {
    quote:
      "Working with Pradyumna has been a great experience. His technical skills and entrepreneurial mindset make him stand out among his peers.",
    name: "Project Collaborator",
    role: "Fellow Developer",
    initials: "PC",
  },
  {
    quote:
      "His dedication to learning and building is truly inspiring. Pradyumna consistently delivers high-quality work on every project.",
    name: "Academic Advisor",
    role: "University Faculty",
    initials: "AA",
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

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden"
    >
      {/* Background orb */}
      <div className="gradient-orb gradient-orb-accent w-[400px] h-[400px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute" />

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
            <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            What people say about working with me
          </p>
        </motion.div>

        {/* Testimonial cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={cardVariants}
              className="glass-card-hover p-8 flex flex-col"
            >
              {/* Quote icon */}
              <div className="mb-6">
                <Quote className="w-8 h-8 text-primary opacity-60" />
              </div>

              {/* Quote text */}
              <p className="text-text-secondary italic leading-relaxed text-[15px] flex-1 mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Person info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/[0.08]">
                {/* Avatar circle with initials */}
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-white">
                    {testimonial.initials}
                  </span>
                </div>

                {/* Name and role */}
                <div>
                  <p className="font-heading font-semibold text-text-primary text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-text-muted text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
