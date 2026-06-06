"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, useInView } from "motion/react";
import { Bot } from "lucide-react";

const INTRO_MESSAGE =
  "Hi, I'm Pradyumna Shukla. I build software products, AI-powered solutions, and digital platforms that solve real-world problems. Explore my journey, projects, achievements, and startups.";

const TYPING_SPEED = 32; // ms per character — slow, deliberate typing

export default function AIIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.4 });
  const [displayedText, setDisplayedText] = useState("");
  const [isTypingDone, setIsTypingDone] = useState(false);
  const hasStarted = useRef(false);

  const startTyping = useCallback(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;

    let index = 0;
    const interval = setInterval(() => {
      index++;
      setDisplayedText(INTRO_MESSAGE.slice(0, index));
      if (index >= INTRO_MESSAGE.length) {
        clearInterval(interval);
        setIsTypingDone(true);
      }
    }, TYPING_SPEED);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isInView) {
      const cleanup = startTyping();
      return cleanup;
    }
  }, [isInView, startTyping]);

  return (
    <section
      id="intro"
      ref={sectionRef}
      className="section-padding flex items-center justify-center min-h-[60vh]"
    >
      <div className="w-full max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, }}
        >
          {/* Glassmorphic card with gradient border */}
          <div className="relative rounded-2xl">
            {/* Gradient border glow */}
            <div
              className="absolute -inset-[1px] rounded-2xl opacity-60 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, rgba(124,58,237,0.5), rgba(59,130,246,0.4), rgba(168,85,247,0.5))",
              }}
            />

            {/* Card body */}
            <div
              className="relative rounded-2xl p-6 sm:p-8 md:p-10"
              style={{
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
              }}
            >
              <div className="flex items-start gap-4 sm:gap-6">
                {/* Avatar */}
                <div className="shrink-0">
                  <div
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg"
                    style={{
                      background: "linear-gradient(135deg, #7C3AED, #3B82F6)",
                      boxShadow: "0 0 24px rgba(124,58,237,0.35)",
                    }}
                  >
                    <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
                  </div>
                </div>

                {/* Chat bubble */}
                <div className="flex-1 min-w-0">
                  {/* Sender label */}
                  <div className="flex items-center gap-2 mb-3">
                    <span
                      className="text-sm font-semibold font-heading"
                      style={{
                        fontFamily: "var(--font-heading)",
                        color: "#A855F7",
                      }}
                    >
                      Pradyumna.AI
                    </span>
                    <span className="pulse-dot" aria-label="Online" />
                  </div>

                  {/* Typed message */}
                  <p
                    className="text-base sm:text-lg md:text-xl leading-relaxed sm:leading-relaxed md:leading-relaxed tracking-wide"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "#E2E8F0",
                    }}
                    aria-label={INTRO_MESSAGE}
                  >
                    {displayedText}
                    {/* Blinking cursor */}
                    <span
                      className={`inline-block w-[2px] h-[1.1em] ml-[2px] align-text-bottom ${
                        isTypingDone ? "animate-pulse" : ""
                      }`}
                      style={{
                        background: "#7C3AED",
                        animation: "blink 1s step-end infinite",
                      }}
                      aria-hidden="true"
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
