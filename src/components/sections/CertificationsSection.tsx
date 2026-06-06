"use client";

import { motion } from "motion/react";
import { Award, ExternalLink } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  link: string;
}

const certifications: Certification[] = [
  {
    title: "ET Hackathon 2026 Semi-Finalist",
    issuer: "Economic Times",
    link: "/economic_times_certificate.pdf",
  },
  {
    title: "Mumbai Hacks",
    issuer: "Mumbai Hacks",
    link: "https://drive.google.com/file/d/1vWOS_ilb1OM64UtVKpLL59neG7tBD0eY/view",
  },
  {
    title: "AWS Academy Graduate - Cloud Architecting",
    issuer: "Amazon Web Services",
    link: "https://www.credly.com/go/AbxQn3jn",
  },
  {
    title: "Cyber Security Certification",
    issuer: "Sanfoundry",
    link: "https://drive.google.com/file/d/1Mg27yHhkrCqGuA8-2WsxcJKLJVjoV6bT/view",
  },
  {
    title: "Python Certification",
    issuer: "HackerRank",
    link: "https://www.hackerrank.com/certificates/dec19efb7f11",
  },
  {
    title: "Google Gemini Certification",
    issuer: "Google",
    link: "https://edu.google.accredible.com/8a091329-28ab-45bf-bfb7-cc54556d49c1#acc.nXHzNF43",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="section-padding relative overflow-hidden"
    >
      {/* Background orb */}
      <div className="gradient-orb gradient-orb-accent w-[350px] h-[350px] top-20 -left-40 absolute" />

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
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Recognized achievements and professional credentials
          </p>
        </motion.div>

        {/* Certification cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto"
        >
          {certifications.map((cert) => (
            <motion.div
              key={cert.title}
              variants={cardVariants}
              className="glass-card-hover p-6 flex flex-col gap-4"
            >
              <div className="flex items-start gap-4">
                {/* Badge icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6 text-primary" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-lg font-semibold text-text-primary mb-1 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-text-secondary text-sm">{cert.issuer}</p>
                </div>
              </div>

              {/* View Certificate link */}
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors duration-300 group mt-auto"
                aria-label={`View certificate: ${cert.title}`}
              >
                <span>View Certificate</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
