"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          background: scrolled
            ? "rgba(9,9,11,0.88)"
            : "rgba(9,9,11,0.6)",
          borderBottom: scrolled
            ? "1px solid var(--border)"
            : "1px solid transparent",
          transition: "background 0.3s ease, border-color 0.3s ease",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 1.5rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Monogram */}
          <motion.a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            style={{
              fontFamily: "var(--font-dm-mono)",
              fontWeight: 500,
              fontSize: "1.25rem",
              color: "var(--accent-teal)",
              textDecoration: "none",
              textShadow: "0 0 12px rgba(0,212,170,0.5)",
              letterSpacing: "0.05em",
            }}
            whileHover={{ textShadow: "0 0 20px rgba(0,212,170,0.8)" }}
          >
            AT
          </motion.a>

          {/* Desktop nav links */}
          <div
            className="desktop-nav"
            style={{ display: "flex", gap: "2rem", alignItems: "center" }}
          >
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-secondary)",
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.9rem",
                  cursor: "pointer",
                  padding: "0.25rem 0",
                  transition: "color 0.2s ease",
                  position: "relative",
                }}
                onMouseEnter={(e) =>
                  ((e.target as HTMLButtonElement).style.color =
                    "var(--text-primary)")
                }
                onMouseLeave={(e) =>
                  ((e.target as HTMLButtonElement).style.color =
                    "var(--text-secondary)")
                }
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <motion.a
              href="https://github.com/Adityatrip26"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              style={{
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                padding: "0.4rem",
                borderRadius: "0.375rem",
                transition: "color 0.2s ease",
              }}
              whileHover={{ color: "var(--text-primary)" }}
            >
              <GithubIcon size={20} />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              style={{
                fontFamily: "var(--font-inter)",
                fontWeight: 600,
                fontSize: "0.85rem",
                color: "#09090b",
                background: "var(--accent-teal)",
                padding: "0.45rem 1.1rem",
                borderRadius: "9999px",
                textDecoration: "none",
                display: "inline-block",
              }}
              whileHover={{
                boxShadow: "0 0 16px rgba(0,212,170,0.5)",
                scale: 1.03,
              }}
              transition={{ duration: 0.15 }}
            >
              Hire Me
            </motion.a>

            {/* Hamburger — mobile only */}
            <button
              className="mobile-menu-btn"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-secondary)",
                cursor: "pointer",
                padding: "0.3rem",
                display: "none",
              }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: "fixed",
              top: "64px",
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(9,9,11,0.98)",
              backdropFilter: "blur(16px)",
              zIndex: 99,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "2.5rem",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => handleNavClick(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-sora)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                {link.label}
              </motion.button>
            ))}
            <motion.a
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              href="https://github.com/Adityatrip26"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                fontFamily: "var(--font-inter)",
                fontSize: "0.9rem",
                textDecoration: "none",
              }}
            >
              <GithubIcon size={18} /> GitHub
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
