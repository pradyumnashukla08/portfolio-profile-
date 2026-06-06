"use client";

import { useState, type FormEvent } from "react";
import { motion } from "motion/react";
import {
  Phone,
  Mail,
  Globe,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from "@emailjs/browser";

interface ContactLink {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}

const contactLinks: ContactLink[] = [
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Phone",
    value: "+91 9224820095",
    href: "tel:+919224820095",
  },
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: "pradyumnashukla08@gmail.com",
    href: "mailto:pradyumnashukla08@gmail.com",
  },
  {
    icon: <FaLinkedin className="w-5 h-5" />,
    label: "LinkedIn",
    value: "linkedin.com/in/pradyumna-shukla",
    href: "https://www.linkedin.com/in/pradyumna-shukla/",
  },
  {
    icon: <FaGithub className="w-5 h-5" />,
    label: "GitHub",
    value: "github.com/pradyumnashukla08",
    href: "https://github.com/pradyumnashukla08",
  },
  {
    icon: <Globe className="w-5 h-5" />,
    label: "Website",
    value: "avasplot.in",
    href: "https://avasplot.in",
  },
];

type FormStatus = "idle" | "sending" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
};

export default function ContactSection() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "placeholder";
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "placeholder";
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "placeholder";

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        publicKey
      );

      setStatus("success");
      setStatusMessage("Message sent successfully! I'll get back to you soon.");
      setFormData({ name: "", email: "", subject: "", message: "" });

      setTimeout(() => {
        setStatus("idle");
        setStatusMessage("");
      }, 5000);
    } catch {
      setStatus("error");
      setStatusMessage(
        "Failed to send message. Please try again or reach out directly via email."
      );

      setTimeout(() => {
        setStatus("idle");
        setStatusMessage("");
      }, 5000);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background orbs */}
      <div className="gradient-orb gradient-orb-primary w-[400px] h-[400px] -top-40 -left-40 absolute" />
      <div className="gradient-orb gradient-orb-secondary w-[350px] h-[350px] bottom-0 -right-32 absolute" />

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
            <span className="gradient-text">Get In Touch</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Have a project in mind or just want to chat? Feel free to reach out.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side: Contact information */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-6"
          >
            <motion.p
              variants={itemVariants}
              className="text-text-secondary text-lg leading-relaxed"
            >
              I&apos;m always interested in hearing about new opportunities,
              collaborations, and interesting projects. Let&apos;s connect!
            </motion.p>

            <div className="flex flex-col gap-3 mt-2">
              {contactLinks.map((link) => (
                <motion.a
                  key={link.label}
                  variants={itemVariants}
                  href={link.href}
                  target={
                    link.href.startsWith("http") ? "_blank" : undefined
                  }
                  rel={
                    link.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="glass-card p-4 flex items-center gap-4 group hover:bg-white/[0.08] hover:border-primary/30 transition-all duration-300"
                  aria-label={`${link.label}: ${link.value}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors duration-300 shrink-0">
                    {link.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="text-text-muted text-xs font-medium uppercase tracking-wider">
                      {link.label}
                    </p>
                    <p className="text-text-primary text-sm font-medium truncate group-hover:text-primary transition-colors duration-300">
                      {link.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right side: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 md:p-8 flex flex-col gap-5"
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-text-secondary text-sm font-medium mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your name"
                  className="w-full bg-transparent border border-glass-border rounded-xl p-4 text-white placeholder:text-text-muted focus:border-primary focus:outline-none transition-colors duration-300"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-text-secondary text-sm font-medium mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  suppressHydrationWarning
                  className="w-full bg-transparent border border-glass-border rounded-xl p-4 text-white placeholder-text-secondary/50 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-colors"
                />
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-text-secondary text-sm font-medium mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What's this about?"
                  className="w-full bg-transparent border border-glass-border rounded-xl p-4 text-white placeholder:text-text-muted focus:border-primary focus:outline-none transition-colors duration-300"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-text-secondary text-sm font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  className="w-full bg-transparent border border-glass-border rounded-xl p-4 text-white placeholder:text-text-muted focus:border-primary focus:outline-none transition-colors duration-300 resize-none"
                />
              </div>

              {/* Status message */}
              {statusMessage && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-center gap-2 p-3 rounded-xl text-sm ${
                    status === "success"
                      ? "bg-green-500/10 text-green-400 border border-green-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0" />
                  )}
                  <span>{statusMessage}</span>
                </motion.div>
              )}

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-gradient w-full flex items-center justify-center gap-2 relative disabled:opacity-70 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {status === "sending" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
