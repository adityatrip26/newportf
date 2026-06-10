"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, ChevronRight, CheckSquare, Square } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import projects, { Project } from "@/data/projects";
import ProjectModal from "./ProjectModal";

function StatusBadge({ status }: { status: Project["status"] }) {
  const isLive = status === "live";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.35rem",
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.7rem",
        padding: "0.25rem 0.65rem",
        borderRadius: "9999px",
        background: isLive ? "rgba(0,212,170,0.1)" : "rgba(245,158,11,0.1)",
        color: isLive ? "var(--accent-teal)" : "var(--accent-gold)",
        border: `1px solid ${isLive ? "rgba(0,212,170,0.3)" : "rgba(245,158,11,0.3)"}`,
        letterSpacing: "0.05em",
      }}
    >
      {isLive ? "✓ Live" : "🚧 In Development"}
    </span>
  );
}

function TagPill({ label }: { label: string }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-dm-mono)",
        fontSize: "0.7rem",
        color: "var(--text-muted)",
        background: "var(--bg-tertiary)",
        border: "1px solid var(--border)",
        padding: "0.2rem 0.6rem",
        borderRadius: "0.25rem",
      }}
    >
      {label}
    </span>
  );
}

function MetricBox({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: "var(--bg-tertiary)",
        border: "1px solid var(--border)",
        borderRadius: "0.375rem",
        padding: "0.6rem 0.75rem",
        textAlign: "center",
        flex: 1,
        minWidth: "80px",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-dm-mono)",
          fontSize: "1rem",
          color: "var(--accent-teal)",
          fontWeight: 500,
          marginBottom: "0.15rem",
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.68rem",
          color: "var(--text-muted)",
          textTransform: "uppercase",
          letterSpacing: "0.05em",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onCaseStudy,
}: {
  project: Project;
  index: number;
  onCaseStudy: () => void;
}) {
  const isDev = project.status === "in-development";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -6 }}
      style={{
        background: "var(--bg-secondary)",
        border: `1px ${isDev ? "dashed" : "solid"} ${isDev ? "rgba(245,158,11,0.35)" : "var(--border)"}`,
        borderRadius: "0.75rem",
        padding: "1.5rem",
        opacity: isDev ? 0.92 : 1,
        display: "flex",
        flexDirection: "column",
        gap: "1.1rem",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
        cursor: "default",
      }}
      onHoverStart={(e) => {
        const el = e.target as HTMLElement;
        const card = el.closest("article") as HTMLElement | null;
        if (card) {
          card.style.borderColor = isDev
            ? "rgba(245,158,11,0.6)"
            : "var(--accent-teal)";
          card.style.boxShadow = `0 0 24px ${isDev ? "rgba(245,158,11,0.15)" : "var(--border-glow)"}`;
        }
      }}
      onHoverEnd={(e) => {
        const el = e.target as HTMLElement;
        const card = el.closest("article") as HTMLElement | null;
        if (card) {
          card.style.borderColor = isDev
            ? "rgba(245,158,11,0.35)"
            : "var(--border)";
          card.style.boxShadow = "none";
        }
      }}
    >
      {/* Top row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.6rem",
          flexWrap: "wrap",
        }}
      >
        <StatusBadge status={project.status} />
        <TagPill label={project.tag} />
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "var(--font-sora)",
          fontWeight: 700,
          fontSize: "1.15rem",
          color: "var(--text-primary)",
          margin: 0,
        }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "var(--font-inter)",
          fontSize: "0.88rem",
          color: "var(--text-secondary)",
          lineHeight: 1.7,
          margin: 0,
          flex: 1,
        }}
      >
        {project.description}
      </p>

      {/* Metrics row — live projects only */}
      {project.metrics && (
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {project.metrics.map((m) => (
            <MetricBox key={m.label} label={m.label} value={m.value} />
          ))}
        </div>
      )}

      {/* Planned features — in-development */}
      {isDev && project.plannedFeatures && (
        <div>
          <p
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.72rem",
              color: "var(--accent-gold)",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.6rem",
            }}
          >
            Planned Features
          </p>
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {project.plannedFeatures.map((f, i) => (
              <li
                key={i}
                style={{
                  display: "flex",
                  gap: "0.5rem",
                  alignItems: "flex-start",
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.83rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.6,
                  marginBottom: "0.35rem",
                }}
              >
                <Square
                  size={13}
                  style={{
                    color: "var(--accent-gold)",
                    flexShrink: 0,
                    marginTop: "3px",
                  }}
                />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tech stack */}
      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
        {project.tech.map((t) => (
          <span key={t} className="skill-pill">
            {t}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          gap: "0.6rem",
          flexWrap: "wrap",
          paddingTop: "0.25rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ fontSize: "0.8rem", padding: "0.45rem 1rem" }}
          >
            Live Demo <ExternalLink size={13} />
          </a>
        ) : (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.3rem",
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.75rem",
              color: "var(--accent-gold)",
              background: "rgba(245,158,11,0.08)",
              border: "1px solid rgba(245,158,11,0.25)",
              padding: "0.4rem 0.85rem",
              borderRadius: "0.375rem",
            }}
          >
            Coming Soon
          </span>
        )}
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost"
          style={{ fontSize: "0.8rem", padding: "0.45rem 0.9rem" }}
        >
          <GithubIcon size={13} />
        </a>
        {project.caseStudy && (
          <button
            onClick={onCaseStudy}
            className="btn-ghost"
            style={{ fontSize: "0.8rem", padding: "0.45rem 0.9rem", color: "var(--accent-teal)", borderColor: "rgba(0,212,170,0.3)" }}
          >
            Case Study <ChevronRight size={13} />
          </button>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeModal, setActiveModal] = useState<Project | null>(null);

  return (
    <section id="projects" style={{ padding: "6rem 1.5rem" }}>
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
            Projects
          </span>
        </motion.div>

        {/* Cards grid */}
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onCaseStudy={() => setActiveModal(project)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <ProjectModal
          project={activeModal}
          onClose={() => setActiveModal(null)}
        />
      )}

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
        }
        @media (max-width: 1024px) {
          .projects-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
