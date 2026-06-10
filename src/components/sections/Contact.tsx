"use client";

/**
 * ──────────────────────────────────────────────────────
 *  EMAILJS SETUP — 3 STEPS (~5 minutes)
 * ──────────────────────────────────────────────────────
 *  1. Go to https://emailjs.com → create a free account
 *  2. Add Email Service (Gmail) → copy the SERVICE ID
 *  3. Create Email Template — use these template variables:
 *       {{from_name}}  {{from_email}}  {{subject}}  {{message}}
 *     → copy the TEMPLATE ID
 *  4. Go to Account → API Keys → copy your PUBLIC KEY
 *  5. Paste all three into .env.local:
 *       NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
 *       NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
 *       NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
 *  6. Restart dev server / redeploy to Vercel
 * ──────────────────────────────────────────────────────
 */

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { sendEmail, ContactFormData } from "@/lib/emailjs";

const contactInfo = [
  {
    icon: <Mail size={17} />,
    label: "Email",
    value: "adityaat7tripathi2002@gmail.com",
    href: "mailto:adityaat7tripathi2002@gmail.com",
  },
  {
    icon: <Phone size={17} />,
    label: "Phone",
    value: "+91 8853833647",
    href: "tel:+918853833647",
  },
  {
    icon: <LinkedinIcon size={17} />,
    label: "LinkedIn",
    value: "linkedin.com/in/aditya-tripathi-277850175",
    href: "https://linkedin.com/in/aditya-tripathi-277850175",
    external: true,
  },
  {
    icon: <GithubIcon size={17} />,
    label: "GitHub",
    value: "github.com/Adityatrip26",
    href: "https://github.com/Adityatrip26",
    external: true,
  },
  {
    icon: <MapPin size={17} />,
    label: "Location",
    value: "Lucknow, Uttar Pradesh, India",
    href: null,
  },
];

type FormState = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "Job Opportunity",
    message: "",
  });
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("loading");
    try {
      await sendEmail(form);
      setFormState("success");
      setForm({ name: "", email: "", subject: "Job Opportunity", message: "" });
    } catch (err: unknown) {
      setFormState("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: "6rem 1.5rem",
        background: "var(--bg-secondary)",
      }}
    >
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
            Contact
          </span>
        </motion.div>

        <div className="contact-grid">
          {/* LEFT — Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              style={{
                fontFamily: "var(--font-sora)",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                color: "var(--text-primary)",
                marginBottom: "0.75rem",
                lineHeight: 1.15,
              }}
            >
              Let&apos;s talk data.
            </h2>
            <p
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.95rem",
                color: "var(--text-secondary)",
                lineHeight: 1.7,
                marginBottom: "2.5rem",
                maxWidth: "400px",
              }}
            >
              Open to Data Analyst, Business Analyst, and Financial Analyst roles.
              Available immediately.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  style={{ display: "flex", alignItems: "flex-start", gap: "0.9rem" }}
                >
                  <div
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "0.375rem",
                      background: "rgba(0,212,170,0.08)",
                      border: "1px solid rgba(0,212,170,0.2)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--accent-teal)",
                      flexShrink: 0,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.72rem",
                        color: "var(--text-muted)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        marginBottom: "0.15rem",
                      }}
                    >
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: "0.88rem",
                          color: "var(--text-secondary)",
                          textDecoration: "none",
                          transition: "color 0.2s ease",
                          wordBreak: "break-all",
                        }}
                        onMouseEnter={(e) =>
                          ((e.target as HTMLAnchorElement).style.color =
                            "var(--accent-teal)")
                        }
                        onMouseLeave={(e) =>
                          ((e.target as HTMLAnchorElement).style.color =
                            "var(--text-secondary)")
                        }
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        style={{
                          fontFamily: "var(--font-inter)",
                          fontSize: "0.88rem",
                          color: "var(--text-secondary)",
                        }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {formState === "success" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "1rem",
                  height: "100%",
                  minHeight: "300px",
                  textAlign: "center",
                  padding: "2rem",
                  background: "rgba(0,212,170,0.04)",
                  border: "1px solid rgba(0,212,170,0.2)",
                  borderRadius: "0.75rem",
                }}
              >
                <CheckCircle size={40} style={{ color: "var(--accent-teal)" }} />
                <h3
                  style={{
                    fontFamily: "var(--font-sora)",
                    fontWeight: 700,
                    fontSize: "1.2rem",
                    color: "var(--text-primary)",
                  }}
                >
                  Message sent!
                </h3>
                <p style={{ fontFamily: "var(--font-inter)", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
                  I&apos;ll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="btn-outline"
                  style={{ marginTop: "0.5rem" }}
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: "var(--bg-tertiary)",
                  border: "1px solid var(--border)",
                  borderRadius: "0.75rem",
                  padding: "1.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.1rem",
                }}
              >
                <div className="form-row">
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", flex: 1 }}>
                    <label
                      htmlFor="contact-name"
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                        letterSpacing: "0.03em",
                      }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="form-input"
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", flex: 1 }}>
                    <label
                      htmlFor="contact-email"
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.8rem",
                        color: "var(--text-muted)",
                      }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="form-input"
                    />
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label
                    htmlFor="contact-subject"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="Job Opportunity">Job Opportunity</option>
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="General Enquiry">General Enquiry</option>
                  </select>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                  <label
                    htmlFor="contact-message"
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role or project..."
                    className="form-input"
                    style={{ resize: "vertical" }}
                  />
                </div>

                {formState === "error" && (
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      alignItems: "flex-start",
                      padding: "0.75rem 1rem",
                      background: "rgba(239,68,68,0.08)",
                      border: "1px solid rgba(239,68,68,0.25)",
                      borderRadius: "0.375rem",
                    }}
                  >
                    <AlertCircle size={16} style={{ color: "var(--accent-red)", flexShrink: 0, marginTop: "1px" }} />
                    <p
                      style={{
                        fontFamily: "var(--font-inter)",
                        fontSize: "0.83rem",
                        color: "var(--accent-red)",
                        margin: 0,
                      }}
                    >
                      {errorMsg}
                    </p>
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={formState === "loading"}
                  className="btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    opacity: formState === "loading" ? 0.75 : 1,
                    cursor: formState === "loading" ? "wait" : "pointer",
                  }}
                  whileHover={
                    formState !== "loading"
                      ? { boxShadow: "0 0 20px rgba(0,212,170,0.4)", scale: 1.01 }
                      : {}
                  }
                >
                  {formState === "loading" ? (
                    <>
                      <span
                        style={{
                          display: "inline-block",
                          width: "14px",
                          height: "14px",
                          border: "2px solid rgba(9,9,11,0.3)",
                          borderTopColor: "#09090b",
                          borderRadius: "50%",
                          animation: "spin 0.7s linear infinite",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send size={15} />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 4rem;
          align-items: start;
        }
        .form-row {
          display: flex;
          gap: 1rem;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr; gap: 2.5rem; }
          .form-row { flex-direction: column; }
        }
      `}</style>
    </section>
  );
}
