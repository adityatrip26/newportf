"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { useEffect } from "react";
import { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ModalSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "2rem" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.75rem",
          marginBottom: "0.9rem",
        }}
      >
        <div
          style={{
            height: "1px",
            width: "24px",
            background: "var(--accent-teal)",
          }}
        />
        <span
          style={{
            fontFamily: "var(--font-dm-mono)",
            fontSize: "0.72rem",
            color: "var(--accent-teal)",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
          }}
        >
          {label}
        </span>
        <div
          style={{
            flex: 1,
            height: "1px",
            background: "var(--border)",
          }}
        />
      </div>
      {children}
    </div>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const cs = project.caseStudy;

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!cs) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-panel"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            style={{
              padding: "1.5rem 1.75rem 1rem",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: "1rem",
              position: "sticky",
              top: 0,
              background: "var(--bg-secondary)",
              zIndex: 10,
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "var(--font-dm-mono)",
                  fontSize: "0.72rem",
                  color: "var(--accent-teal)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {project.tag}
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-sora)",
                  fontWeight: 700,
                  fontSize: "1.3rem",
                  color: "var(--text-primary)",
                  margin: "0.25rem 0 0",
                }}
              >
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              aria-label="Close modal"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid var(--border)",
                borderRadius: "0.375rem",
                color: "var(--text-secondary)",
                cursor: "pointer",
                padding: "0.4rem",
                display: "flex",
                alignItems: "center",
                flexShrink: 0,
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: "1.75rem" }}>
            {/* Problem */}
            <ModalSection label="The Problem">
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.93rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {cs.problem}
              </p>
            </ModalSection>

            {/* Solution */}
            <ModalSection label="The Solution">
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.93rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {cs.solution}
              </p>
            </ModalSection>

            {/* Architecture or Modules */}
            {cs.architecture && (
              <ModalSection label="Architecture">
                <div
                  style={{
                    background: "#0d1117",
                    border: "1px solid var(--border)",
                    borderRadius: "0.5rem",
                    padding: "1rem 1.25rem",
                  }}
                >
                  <code
                    style={{
                      fontFamily: "var(--font-dm-mono)",
                      fontSize: "0.82rem",
                      color: "var(--accent-teal)",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                    }}
                  >
                    {cs.architecture}
                  </code>
                </div>
              </ModalSection>
            )}

            {cs.modules && (
              <ModalSection label="Modules">
                <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
                  {cs.modules.map((m, i) => (
                    <li
                      key={i}
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.9rem",
                        color: "var(--text-secondary)",
                        lineHeight: 1.7,
                        marginBottom: "0.3rem",
                      }}
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </ModalSection>
            )}

            {/* Key Features */}
            <ModalSection label="Key Features">
              <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
                {cs.features.map((f, i) => (
                  <li
                    key={i}
                    style={{
                      display: "flex",
                      gap: "0.6rem",
                      alignItems: "flex-start",
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.9rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.65,
                      marginBottom: "0.5rem",
                    }}
                  >
                    <span style={{ color: "var(--accent-teal)", flexShrink: 0, marginTop: "2px" }}>▸</span>
                    {f}
                  </li>
                ))}
              </ul>
            </ModalSection>

            {/* Learnings */}
            <ModalSection label="What I Learned">
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.93rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.75,
                  margin: 0,
                }}
              >
                {cs.learnings}
              </p>
            </ModalSection>

            {/* What's Next */}
            {cs.next && (
              <ModalSection label="What's Next">
                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.93rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.75,
                    margin: 0,
                  }}
                >
                  {cs.next}
                </p>
              </ModalSection>
            )}

            {/* Footer buttons */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
                paddingTop: "0.5rem",
                borderTop: "1px solid var(--border)",
                marginTop: "0.5rem",
              }}
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Live Demo <ExternalLink size={14} />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                View GitHub <GithubIcon size={14} />
              </a>
              <button onClick={onClose} className="btn-ghost">
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
