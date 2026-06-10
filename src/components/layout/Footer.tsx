"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--accent-teal)",
        background: "var(--bg-secondary)",
        padding: "1.75rem 1.5rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        {/* Left */}
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "0.82rem",
            color: "var(--text-muted)",
          }}
        >
          © 2026 Aditya Tripathi
        </p>

        {/* Center — social icons */}
        <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
          {[
            {
              href: "https://github.com/Adityatrip26",
              label: "GitHub",
              icon: <GithubIcon size={18} />,
            },
            {
              href: "https://linkedin.com/in/aditya-tripathi-277850175",
              label: "LinkedIn",
              icon: <LinkedinIcon size={18} />,
            },
            {
              href: "mailto:adityaat7tripathi2002@gmail.com",
              label: "Email",
              icon: <Mail size={18} />,
            },
          ].map(({ href, label, icon }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              style={{
                color: "var(--text-muted)",
                display: "flex",
                alignItems: "center",
                padding: "0.35rem",
                borderRadius: "0.375rem",
              }}
              whileHover={{ color: "var(--accent-teal)", scale: 1.1 }}
              transition={{ duration: 0.15 }}
            >
              {icon}
            </motion.a>
          ))}
        </div>

        {/* Right */}
        <div style={{ textAlign: "right" }}>
          <p
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontSize: "0.8rem",
              color: "var(--accent-teal)",
              marginBottom: "0.2rem",
            }}
          >
            ECE → Data → Finance.
          </p>
          <p
            style={{
              fontFamily: "var(--font-inter)",
              fontSize: "0.72rem",
              color: "var(--text-muted)",
            }}
          >
            Built with Next.js 15 + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
