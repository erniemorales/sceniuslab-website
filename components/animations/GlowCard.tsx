"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function GlowCard({
  children,
  className = "",
  glowColor = "rgba(124, 58, 237, 0.15)",
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.02,
        boxShadow: `0 0 40px ${glowColor}`,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`bg-white/[0.03] border border-white/5 rounded-2xl transition-colors duration-300 hover:border-scenius-500/30 ${className}`}
    >
      {children}
    </motion.div>
  );
}
