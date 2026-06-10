"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  glowColor?: string;
  hoverLift?: number;
}

export default function GlowCard({
  children,
  className = "",
  style,
  onClick,
  glowColor = "var(--border-glow)",
  hoverLift = 4,
}: GlowCardProps) {
  return (
    <motion.div
      className={`glow-card ${className}`}
      style={style}
      whileHover={{
        y: -hoverLift,
        boxShadow: `0 0 24px ${glowColor}, 0 8px 32px rgba(0,0,0,0.4)`,
        borderColor: "var(--accent-teal)",
      }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
