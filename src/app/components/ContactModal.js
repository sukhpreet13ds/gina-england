"use client";

import { useState, useEffect } from "react";
import { IoClose } from "react-icons/io5";

export function openContactModal(subject = "") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-contact-modal", { detail: { subject } }));
  }
}

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const handleOpen = (e) => {
      const presetSubject = e.detail?.subject || "";
      setFormData((prev) => ({
        ...prev,
        subject: presetSubject || prev.subject,
      }));
      setSubmitted(false);
      setIsOpen(true);
    };

    window.addEventListener("open-contact-modal", handleOpen);
    return () => window.removeEventListener("open-contact-modal", handleOpen);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to send message. Please try again.");
      } else {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`contact-modal-backdrop ${isOpen ? "is-open" : ""}`}
      aria-hidden={!isOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsOpen(false);
      }}
    >
      <div
        className="contact-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
      >
        <button
          type="button"
          className="contact-modal-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close contact modal"
        >
          <IoClose size={26} aria-hidden="true" />
        </button>

        <span className="contact-modal-eyebrow">BOOK YOUR SESSION</span>
        <h2 id="contact-modal-title" className="contact-modal-title">
          Contact &amp; Appointment
        </h2>

        {submitted ? (
          <div className="contact-modal-success">
            <p className="contact-modal-success-text">
              Thank you for reaching out! Gina will get back to you shortly to plan your session.
            </p>
            <button
              type="button"
              className="contact-modal-submit"
              onClick={() => setIsOpen(false)}
            >
              CLOSE
            </button>
          </div>
        ) : (
          <form className="contact-modal-form" onSubmit={handleSubmit}>
            {errorMsg && (
              <p style={{ color: "#fca5a5", fontSize: 13 }}>{errorMsg}</p>
            )}
            <div className="contact-modal-field">
              <label htmlFor="contact-name" className="contact-modal-label">
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="contact-modal-input"
              />
            </div>

            <div className="contact-modal-field">
              <label htmlFor="contact-email" className="contact-modal-label">
                Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="contact-modal-input"
              />
            </div>

            <div className="contact-modal-field">
              <label htmlFor="contact-subject" className="contact-modal-label">
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Session inquiry or appointment"
                className="contact-modal-input"
              />
            </div>

            <div className="contact-modal-field">
              <label htmlFor="contact-message" className="contact-modal-label">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about the session you're looking for..."
                className="contact-modal-textarea"
              />
            </div>

            <button type="submit" className="contact-modal-submit" disabled={submitting}>
              {submitting ? "SENDING..." : "SEND MESSAGE"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
