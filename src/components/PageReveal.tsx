"use client";

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

export default function PageReveal() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Hide the loader after 1.2 seconds
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ y: "-100vh" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-2xl font-heading">P</span>
            </div>
            <span className="text-2xl sm:text-4xl font-heading font-bold tracking-widest text-white">
              PRADYUMNA
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
