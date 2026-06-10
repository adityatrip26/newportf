"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timelineItems = [
  { date: "Jun 2025", event: "ECE Graduate — Unplaced" },
  { date: "Feb 2026", event: "Pivoted to Data Analytics" },
  { date: "Mar 2026", event: "Mastered Python · Pandas · SQL · Power BI" },
  { date: "Apr 2026", event: "Built & deployed FinPulse" },
  { date: "May 2026", event: "2 live projects · Actively hiring" },
];

function SectionTitle({ prefix, title }: { prefix: string; title: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5 }}
      style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "3rem" }}
    >
      <span className="section-title-prefix">{prefix}</span>
      <span
        className="section-title-word"
        style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
      >
        {title}
      </span>
    </motion.div>
  );
}

export default function About() {
  const timelineRef = useRef(null);
  const timelineInView = useInView(timelineRef, { once: true, margin: "-60px" });

  return (
    <section id="about" style={{ padding: "6rem 1.5rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <SectionTitle prefix="// " title="About" />

        <div className="about-grid">
          {/* LEFT — Copy */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 700,
                fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
                color: "var(--text-primary)",
                marginBottom: "1.5rem",
              }}
            >
              The Unconventional Path
            </motion.h2>

            {[
              `I'm an Electronics & Communication Engineering graduate who took the road less traveled. After going unplaced in campus placements, I pivoted hard — and in February 2026, I made a decision that changed everything: I started learning data analytics from scratch, with a deliberate focus on financial markets.`,
              `Four months later, I've built production-deployed NLP tools that process 500+ news sources, written full data pipelines from API to dashboard, and developed a genuine understanding of both the data and the domain it serves.`,
              `I'm not the candidate who followed the conventional path. I'm the one who built one.`,
            ].map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.97rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  marginBottom: "1.1rem",
                }}
              >
                {para}
              </motion.p>
            ))}

            {/* Highlight card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.45 }}
              style={{
                marginTop: "1.5rem",
                padding: "1rem 1.25rem",
                background: "rgba(0,212,170,0.05)",
                border: "1px solid rgba(0,212,170,0.2)",
                borderLeft: "3px solid var(--accent-teal)",
                borderRadius: "0 0.5rem 0.5rem 0",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "0.85rem",
                  color: "var(--accent-teal)",
                  margin: 0,
                }}
              >
                ECE → Data Analytics → Financial Markets in 4 months.
              </p>
            </motion.div>
          </div>

          {/* RIGHT — Timeline */}
          <div ref={timelineRef}>
            <h3
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 700,
                fontSize: "1rem",
                color: "var(--text-muted)",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
                marginBottom: "2rem",
              }}
            >
              Journey
            </h3>

            <div style={{ position: "relative", paddingLeft: "1.5rem" }}>
              {/* Vertical line */}
              <div
                className="timeline-line"
                style={{
                  position: "absolute",
                  left: "4px",
                  top: "8px",
                  bottom: "8px",
                }}
              />

              {timelineItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  style={{
                    display: "flex",
                    gap: "1rem",
                    marginBottom: "1.75rem",
                    position: "relative",
                  }}
                >
                  {/* Dot */}
                  <div
                    className="timeline-dot"
                    style={{
                      position: "absolute",
                      left: "-1.5rem",
                      top: "5px",
                    }}
                  />

                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-dm-mono)",
                        fontSize: "0.78rem",
                        color: "var(--accent-teal)",
                        marginBottom: "0.2rem",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {item.date}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.9rem",
                        color: "var(--text-primary)",
                        fontWeight: 500,
                      }}
                    >
                      {item.event}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>
    </section>
  );
}
