"use client";

import { motion, Variants } from "framer-motion";

interface TerminalWindowProps {
  className?: string;
  style?: React.CSSProperties;
}

const lines = [
  { text: "$ analyze --ticker WIPRO", color: "var(--text-primary)" },
  { text: "> Fetching from 500+ sources...", color: "var(--text-secondary)" },
  { text: "> Running VADER NLP pipeline...", color: "var(--text-secondary)" },
  { text: "> Signal detected: BULLISH ▲", color: "var(--accent-teal)" },
  { text: "> Avg Score:  +0.509", color: "var(--accent-teal)" },
  { text: "> Confidence: 84.0%", color: "var(--accent-teal)" },
  { text: "> Articles:   10", color: "var(--text-secondary)" },
  { text: "████████████████ 100%", color: "var(--accent-teal)" },
  { text: "✓ Analysis complete.", color: "#4ade80" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.22,
      delayChildren: 0.5,
    },
  },
};

const lineVariants: Variants = {
  hidden: { opacity: 0, x: -8 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.2, ease: "easeOut" },
  },
};

export default function TerminalWindow({ className = "", style }: TerminalWindowProps) {
  return (
    <div className={`terminal-window ${className}`} style={style}>
      {/* Title bar */}
      <div className="terminal-titlebar">
        <span className="terminal-dot" style={{ background: "#ff5f57" }} />
        <span className="terminal-dot" style={{ background: "#febc2e" }} />
        <span className="terminal-dot" style={{ background: "#28c840" }} />
        <span
          style={{
            marginLeft: "0.75rem",
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
            letterSpacing: "0.05em",
          }}
        >
          FinPulse Terminal
        </span>
      </div>

      {/* Body */}
      <div className="terminal-body">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {lines.map((line, i) => (
            <motion.div
              key={i}
              variants={lineVariants}
              style={{
                color: line.color,
                fontFamily: "var(--font-dm-mono)",
                fontSize: "0.82rem",
                lineHeight: "1.9",
                whiteSpace: "pre",
              }}
            >
              {line.text}
            </motion.div>
          ))}

          {/* Blinking cursor */}
          <motion.div
            variants={lineVariants}
            style={{ marginTop: "0.25rem" }}
          >
            <span className="cursor-blink" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
