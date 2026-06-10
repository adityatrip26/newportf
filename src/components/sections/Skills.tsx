"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  BarChart2,
  TrendingUp,
  DollarSign,
  Brain,
  Zap,
  Wrench,
  LucideIcon,
} from "lucide-react";
import GlowCard from "@/components/ui/GlowCard";
import skillCategories from "@/data/skills";

const iconMap: Record<string, LucideIcon> = {
  BarChart2,
  TrendingUp,
  DollarSign,
  Brain,
  Zap,
  Wrench,
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" style={{ padding: "6rem 1.5rem", background: "var(--bg-secondary)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>

        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "3rem" }}
        >
          <span className="section-title-prefix">// </span>
          <span
            className="section-title-word"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)" }}
          >
            Skills
          </span>
        </motion.div>

        {/* Grid */}
        <div ref={ref} className="skills-grid">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon];
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.45 }}
              >
                <GlowCard style={{ padding: "1.5rem", height: "100%" }}>
                  {/* Icon + title row */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.75rem",
                      marginBottom: "1.25rem",
                    }}
                  >
                    <div
                      style={{
                        width: "38px",
                        height: "38px",
                        borderRadius: "0.5rem",
                        background: `${cat.color}18`,
                        border: `1px solid ${cat.color}40`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      {Icon && <Icon size={18} style={{ color: cat.color }} />}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--font-sora)",
                        fontWeight: 700,
                        fontSize: "0.95rem",
                        color: "var(--text-primary)",
                        margin: 0,
                      }}
                    >
                      {cat.title}
                    </h3>
                  </div>

                  {/* Skill pills */}
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.4rem",
                    }}
                  >
                    {cat.items.map((item) => (
                      <span key={item} className="skill-pill">
                        {item}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 900px) {
          .skills-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 540px) {
          .skills-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
