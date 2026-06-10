"use client";

import { useState, useEffect } from "react";
import { motion, Variants } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import TerminalWindow from "@/components/ui/TerminalWindow";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const subtitles = [
  "Data Analyst_",
  "Financial Analyst_",
  "MIS Executive",
  "PowerBI Developer",
];

const stats = [
  { value: "500+", label: "News Sources" },
  { value: "84%", label: "NLP Accuracy" },
  { value: "3", label: "Projects Built" },
  { value: "4", label: "Months — Self-Taught" },
];

export default function Hero() {
  const [subtitleIdx, setSubtitleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = subtitles[subtitleIdx];
    if (typing) {
      if (displayed.length < target.length) {
        const t = setTimeout(
          () => setDisplayed(target.slice(0, displayed.length + 1)),
          60
        );
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          35
        );
        return () => clearTimeout(t);
      } else {
        setSubtitleIdx((i) => (i + 1) % subtitles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, subtitleIdx]);

  const wordVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
    }),
  };

  return (
    <section
      id="hero"
      className="dot-grid"
      style={{
        minHeight: "100vh",
        paddingTop: "64px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Radial glow behind */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          right: "10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(0,212,170,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 1.5rem 2rem",
          width: "100%",
        }}
      >
        {/* Two-column hero */}
        <div className="hero-grid">
          {/* LEFT — text */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "1.5rem" }}>
            {/* Available label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "var(--accent-teal)",
                  boxShadow: "0 0 8px var(--accent-teal)",
                  animation: "blink 2s ease-in-out infinite",
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "0.75rem",
                  color: "var(--accent-teal)",
                  textTransform: "uppercase",
                  letterSpacing: "0.15em",
                }}
              >
                Available for Hire
              </span>
            </motion.div>

            {/* Name */}
            <div>
              {["Aditya", "Tripathi"].map((word, i) => (
                <motion.h1
                  key={word}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  style={{
                    fontFamily: "var(--font-sora)",
                    fontWeight: 800,
                    fontSize: "clamp(3rem, 8vw, 5.5rem)",
                    lineHeight: 1.05,
                    color: "var(--text-primary)",
                    margin: 0,
                    display: "block",
                  }}
                >
                  {word}
                </motion.h1>
              ))}
            </div>

            {/* Typewriter subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              style={{
                fontFamily: "var(--font-dm-mono)",
                fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                color: "var(--accent-teal)",
                minHeight: "2rem",
                display: "flex",
                alignItems: "center",
              }}
            >
              {displayed}
              <span className="cursor-blink" style={{ marginLeft: "2px" }} />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "1rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                maxWidth: "480px",
                margin: 0,
              }}
            >
              Self-taught data professional specialising in financial markets.
              I build tools that turn market noise into actionable signals.
            </motion.p>

            {/* CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.45 }}
              style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-primary"
              >
                View My Work <ArrowDown size={16} />
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                Download Resume <Download size={16} />
              </a>
            </motion.div>
          </div>

          {/* RIGHT — Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <TerminalWindow style={{ width: "100%", maxWidth: "480px" }} />
          </motion.div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="stats-strip"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            marginTop: "3rem",
            borderRadius: "0.5rem",
            overflow: "hidden",
          }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                padding: "1.5rem 1rem",
                textAlign: "center",
                borderRight:
                  i < stats.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "clamp(1.5rem, 3vw, 2rem)",
                  fontWeight: 500,
                  marginBottom: "0.3rem",
                }}
              >
                <AnimatedCounter value={stat.value} />
              </div>
              <div
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }
        @media (max-width: 600px) {
          .stats-strip > div {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .stats-strip {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .stats-strip > div:nth-child(2) {
            border-right: none !important;
          }
          .stats-strip > div:nth-child(1),
          .stats-strip > div:nth-child(2) {
            border-bottom: 1px solid var(--border);
          }
        }
      `}</style>
    </section>
  );
}
