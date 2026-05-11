"use client";

import { motion } from "framer-motion";

export default function VSBadge() {
  return (
    <div className="hidden sm:flex items-center justify-center">
      <motion.div
        className="relative flex items-center justify-center w-10 h-10 rounded-full"
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full bg-indigo-500 opacity-20"
          animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0, 0.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        <span className="relative z-10 text-xs font-black text-indigo-600 dark:text-indigo-400 tracking-tight">
          VS
        </span>
      </motion.div>
    </div>
  );
}
