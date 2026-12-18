"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiMail,
  FiEdit3,
  FiSettings,
  FiLogOut,
  FiExternalLink,
  FiTrash2,
  FiCheckCircle,
  FiSave,
} from "react-icons/fi";
import { DEFAULT_SITE_CONTENT } from "@/lib/defaultContent";
import "./admin.css";

export default function AdminPage() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [mailgunConfigured, setMailgunConfigured] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard tabs
  const [activeTab, setActiveTab] = useState("inquiries");

  // Submissions state
  const [submissions, setSubmissions] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Content editor state
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT);
  const [contentSaving, setContentSaving] = useState(false);
  const [contentMsg, setContentMsg] = useState("");

  // Credentials state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [credMsg, setCredMsg] = useState({ type: "", text: "" });
  const [credSaving, setCredSaving] = useState(false);

  const loadDashboardData = useCallback(async () => {
    try {
      const [subRes, contentRes] = await Promise.all([
        fetch("/api/admin/submissions"),
        fetch("/api/content"),
      ]);

      if (subRes.ok) {
        const subData = await subRes.json();
        setSubmissions(subData.submissions || []);
      }

      if (contentRes.ok) {
        const contentData = await contentRes.json();
        if (contentData.content) {
          setContent(contentData.content);
        }
      }
    } catch (err) {
      console.error("Failed to load admin data:", err);
    }
  }, []);

  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/admin/me");
        if (res.ok) {
          const data = await res.json();
          setAuthenticated(true);
          setAdminEmail(data.email || "");
          setNewEmail(data.email || "");
          setMailgunConfigured(Boolean(data.mailgunConfigured));
          await loadDashboardData();
        }
      } catch {
        // Not authenticated
      } finally {
        setAuthChecked(true);
      }
    }
    checkSession();
  }, [loadDashboardData]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    setLoginLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setLoginError(data.error || "Invalid credentials");
      } else {
        setAuthenticated(true);
        setAdminEmail(data.email);
        setNewEmail(data.email);
        await loadDashboardData();
      }
    } catch {
      setLoginError("Unable to connect to server.");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthenticated(false);
    setAdminEmail("");
  };

  const toggleRead = async (item) => {
    const nextRead = !item.is_read;
    await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, is_read: nextRead }),
    });
    setSubmissions((prev) =>
      prev.map((s) => (s.id === item.id ? { ...s, is_read: nextRead ? 1 : 0 } : s))
    );
  };

  const deleteSubmission = async (id) => {
    await fetch(`/api/admin/submissions?id=${id}`, { method: "DELETE" });
    setSubmissions((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSaveContent = async () => {
    setContentSaving(true);
    setContentMsg("");
    try {
      const res = await fetch("/api/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      if (res.ok) {
        setContentMsg("Page content saved and published!");
      } else {
        setContentMsg("Failed to save content.");
      }
    } catch {
      setContentMsg("Error saving content.");
    } finally {
      setContentSaving(false);
    }
  };

  const handleUpdateCredentials = async (e) => {
    e.preventDefault();
    setCredSaving(true);
    setCredMsg({ type: "", text: "" });
    try {
      const res = await fetch("/api/admin/credentials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newEmail, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setAdminEmail(data.email);
        setCurrentPassword("");
        setNewPassword("");
        setCredMsg({ type: "success", text: "Credentials updated successfully." });
      } else {
        setCredMsg({ type: "error", text: data.error || "Update failed." });
      }
    } catch {
      setCredMsg({ type: "error", text: "Server error while updating credentials." });
    } finally {
      setCredSaving(false);
    }
  };

  const updateField = (section, key, value) => {
    setContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }));
  };

  const updateArrayItem = (section, arrayKey, index, field, value) => {
    setContent((prev) => {
      const updated = [...prev[section][arrayKey]];
      updated[index] = { ...updated[index], [field]: value };
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [arrayKey]: updated,
        },
      };
    });
  };

  if (!authChecked) {
    return (
      <div className="admin-shell">
        <div className="admin-login-wrap">
          <p style={{ color: "#9e9e9e" }}>Loading admin panel...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="admin-shell">
        <div className="admin-login-wrap">
          <div className="admin-login-card">
            <Image
              src="/assets/ginaLogo.svg"
              alt="Gina England Photography"
              width={180}
              height={42}
              className="admin-login-logo"
            />
            <span className="admin-login-eyebrow">ADMIN PORTAL</span>
            <h1 className="admin-login-title">Sign In</h1>

            {loginError && <div className="admin-alert admin-alert--error">{loginError}</div>}

            <form className="admin-form" onSubmit={handleLogin}>
              <div className="admin-field">
                <label className="admin-label" htmlFor="admin-email">
                  Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  className="admin-input"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="gina@ginaengland.com"
                />
              </div>

              <div className="admin-field">
                <label className="admin-label" htmlFor="admin-password">
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  required
                  className="admin-input"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>

              <button type="submit" className="admin-btn-primary" disabled={loginLoading}>
                {loginLoading ? "SIGNING IN..." : "SIGN IN"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const unreadCount = submissions.filter((s) => !s.is_read).length;
  const filteredSubmissions = submissions.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.subject.toLowerCase().includes(q) ||
      s.message.toLowerCase().includes(q)
    );
  });

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <div className="admin-topbar-left">
            <Image
              src="/assets/ginaLogo.svg"
              alt="Gina England Photography"
              width={150}
              height={35}
              className="admin-topbar-logo"
            />
            <span className="admin-badge">Admin</span>
          </div>

          <div className="admin-topbar-right">
            <span className="admin-user-email">{adminEmail}</span>
            <Link href="/" target="_blank" className="admin-btn-outline">
              <span>View Site</span>
              <FiExternalLink size={13} />
            </Link>
            <button type="button" onClick={handleLogout} className="admin-btn-outline">
              <FiLogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="admin-main">
        <div className="admin-tabs">
          <button
            type="button"
            className={`admin-tab ${activeTab === "inquiries" ? "is-active" : ""}`}
            onClick={() => setActiveTab("inquiries")}
          >
            <FiMail size={15} />
            <span>Inquiries</span>
            {unreadCount > 0 && <span className="admin-tab-count">{unreadCount}</span>}
          </button>

          <button
            type="button"
            className={`admin-tab ${activeTab === "content" ? "is-active" : ""}`}
            onClick={() => setActiveTab("content")}
          >
            <FiEdit3 size={15} />
            <span>Page Content</span>
          </button>

          <button
            type="button"
            className={`admin-tab ${activeTab === "settings" ? "is-active" : ""}`}
            onClick={() => setActiveTab("settings")}
          >
            <FiSettings size={15} />
            <span>Account &amp; Settings</span>
          </button>
        </div>

        {activeTab === "inquiries" && (
          <div>
            <div className="admin-toolbar">
              <input
                type="search"
                className="admin-input admin-search"
                placeholder="Search inquiries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <span style={{ fontSize: 13, color: "#9e9e9e" }}>
                Total: {filteredSubmissions.length}
              </span>
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="admin-section-card">
                <p style={{ color: "#9e9e9e", fontSize: 14 }}>No inquiries found yet.</p>
              </div>
            ) : (
              <div className="admin-submissions-grid">
                {filteredSubmissions.map((item) => (
                  <div
                    key={item.id}
                    className={`admin-submission-card ${!item.is_read ? "is-unread" : ""}`}
                  >
                    <div className="admin-submission-head">
                      <div>
                        <div className="admin-submission-name">{item.name}</div>
                        <div className="admin-submission-meta">
                          {item.email} &bull;{" "}
                          {new Date(item.created_at).toLocaleString()}
                        </div>
                      </div>

                      <div className="admin-submission-actions">
                        <button
                          type="button"
                          className="admin-icon-btn"
                          onClick={() => toggleRead(item)}
                        >
                          <FiCheckCircle size={13} />
                          <span>{item.is_read ? "Mark Unread" : "Mark Read"}</span>
                        </button>
                        <button
                          type="button"
                          className="admin-icon-btn admin-icon-btn--danger"
                          onClick={() => deleteSubmission(item.id)}
                        >
                          <FiTrash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                    <div className="admin-submission-subject">{item.subject}</div>
                    <p className="admin-submission-message">{item.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "content" && (
          <div>
            {contentMsg && (
              <div className="admin-alert admin-alert--success">{contentMsg}</div>
            )}

            {/* Hero Section */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">Hero Section</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Title Line 1</label>
                  <input
                    className="admin-input"
                    value={content.hero.titleLine1}
                    onChange={(e) => updateField("hero", "titleLine1", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Title Line 2</label>
                  <input
                    className="admin-input"
                    value={content.hero.titleLine2}
                    onChange={(e) => updateField("hero", "titleLine2", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Location</label>
                  <input
                    className="admin-input"
                    value={content.hero.location}
                    onChange={(e) => updateField("hero", "location", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">CTA Button Label</label>
                  <input
                    className="admin-input"
                    value={content.hero.ctaLabel}
                    onChange={(e) => updateField("hero", "ctaLabel", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Subtitle Line 1</label>
                  <input
                    className="admin-input"
                    value={content.hero.subtitleLine1}
                    onChange={(e) => updateField("hero", "subtitleLine1", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Subtitle Accent</label>
                  <input
                    className="admin-input"
                    value={content.hero.subtitleAccent}
                    onChange={(e) => updateField("hero", "subtitleAccent", e.target.value)}
                  />
                </div>
              </div>
              <div className="admin-field" style={{ marginTop: 16 }}>
                <label className="admin-label">Hero Description</label>
                <textarea
                  className="admin-textarea"
                  value={content.hero.description}
                  onChange={(e) => updateField("hero", "description", e.target.value)}
                />
              </div>
            </div>

            {/* Gallery Intro */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">Portfolio Gallery Intro</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Heading Line 1</label>
                  <input
                    className="admin-input"
                    value={content.gallery.titleLine1}
                    onChange={(e) => updateField("gallery", "titleLine1", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 2</label>
                  <input
                    className="admin-input"
                    value={content.gallery.titleLine2}
                    onChange={(e) => updateField("gallery", "titleLine2", e.target.value)}
                  />
                </div>
              </div>
              <div className="admin-field" style={{ marginTop: 16 }}>
                <label className="admin-label">Description</label>
                <textarea
                  className="admin-textarea"
                  value={content.gallery.description}
                  onChange={(e) => updateField("gallery", "description", e.target.value)}
                />
              </div>
            </div>

            {/* Sessions Accordion */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">Choose Your Session</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Eyebrow</label>
                  <input
                    className="admin-input"
                    value={content.sessions.eyebrow}
                    onChange={(e) => updateField("sessions", "eyebrow", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 1</label>
                  <input
                    className="admin-input"
                    value={content.sessions.headingLine1}
                    onChange={(e) => updateField("sessions", "headingLine1", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 2</label>
                  <input
                    className="admin-input"
                    value={content.sessions.headingLine2}
                    onChange={(e) => updateField("sessions", "headingLine2", e.target.value)}
                  />
                </div>
              </div>

              {content.sessions.items.map((item, idx) => (
                <div key={item.id} className="admin-subcard">
                  <div className="admin-subcard-title">Session {idx + 1}</div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Title</label>
                      <input
                        className="admin-input"
                        value={item.title}
                        onChange={(e) =>
                          updateArrayItem("sessions", "items", idx, "title", e.target.value)
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Subtitle</label>
                      <input
                        className="admin-input"
                        value={item.subtitle}
                        onChange={(e) =>
                          updateArrayItem("sessions", "items", idx, "subtitle", e.target.value)
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">CTA Label</label>
                      <input
                        className="admin-input"
                        value={item.ctaLabel}
                        onChange={(e) =>
                          updateArrayItem("sessions", "items", idx, "ctaLabel", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="admin-field" style={{ marginTop: 12 }}>
                    <label className="admin-label">Description</label>
                    <textarea
                      className="admin-textarea"
                      value={item.description}
                      onChange={(e) =>
                        updateArrayItem("sessions", "items", idx, "description", e.target.value)
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Experience Section */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">The Experience</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Eyebrow</label>
                  <input
                    className="admin-input"
                    value={content.experience.eyebrow}
                    onChange={(e) => updateField("experience", "eyebrow", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 1</label>
                  <input
                    className="admin-input"
                    value={content.experience.headingLine1}
                    onChange={(e) => updateField("experience", "headingLine1", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 2</label>
                  <input
                    className="admin-input"
                    value={content.experience.headingLine2}
                    onChange={(e) => updateField("experience", "headingLine2", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Intro Line 1</label>
                  <input
                    className="admin-input"
                    value={content.experience.introLine1}
                    onChange={(e) => updateField("experience", "introLine1", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Intro Line 2</label>
                  <input
                    className="admin-input"
                    value={content.experience.introLine2}
                    onChange={(e) => updateField("experience", "introLine2", e.target.value)}
                  />
                </div>
              </div>

              {content.experience.steps.map((step, idx) => (
                <div key={step.num} className="admin-subcard">
                  <div className="admin-subcard-title">Step {step.num}</div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Title</label>
                      <input
                        className="admin-input"
                        value={step.title}
                        onChange={(e) =>
                          updateArrayItem("experience", "steps", idx, "title", e.target.value)
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Description</label>
                      <input
                        className="admin-input"
                        value={step.description}
                        onChange={(e) =>
                          updateArrayItem(
                            "experience",
                            "steps",
                            idx,
                            "description",
                            e.target.value
                          )
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Meet Photographer */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">Meet Your Photographer</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Heading</label>
                  <input
                    className="admin-input"
                    value={content.photographer.heading}
                    onChange={(e) => updateField("photographer", "heading", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Quote Author</label>
                  <input
                    className="admin-input"
                    value={content.photographer.quoteAuthor}
                    onChange={(e) => updateField("photographer", "quoteAuthor", e.target.value)}
                  />
                </div>
              </div>
              <div className="admin-field" style={{ marginTop: 16 }}>
                <label className="admin-label">Quote</label>
                <textarea
                  className="admin-textarea"
                  value={content.photographer.quote}
                  onChange={(e) => updateField("photographer", "quote", e.target.value)}
                />
              </div>
              <div className="admin-field" style={{ marginTop: 16 }}>
                <label className="admin-label">Bio Paragraph 1</label>
                <textarea
                  className="admin-textarea"
                  value={content.photographer.bio1}
                  onChange={(e) => updateField("photographer", "bio1", e.target.value)}
                />
              </div>
              <div className="admin-field" style={{ marginTop: 16 }}>
                <label className="admin-label">Bio Paragraph 2</label>
                <textarea
                  className="admin-textarea"
                  value={content.photographer.bio2}
                  onChange={(e) => updateField("photographer", "bio2", e.target.value)}
                />
              </div>
            </div>

            {/* CTA & Testimonials */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">CTA &amp; Testimonials</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Eyebrow</label>
                  <input
                    className="admin-input"
                    value={content.ctaTestimonials.eyebrow}
                    onChange={(e) => updateField("ctaTestimonials", "eyebrow", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Button Label</label>
                  <input
                    className="admin-input"
                    value={content.ctaTestimonials.buttonLabel}
                    onChange={(e) =>
                      updateField("ctaTestimonials", "buttonLabel", e.target.value)
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 1</label>
                  <input
                    className="admin-input"
                    value={content.ctaTestimonials.headingLine1}
                    onChange={(e) =>
                      updateField("ctaTestimonials", "headingLine1", e.target.value)
                    }
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Heading Line 2</label>
                  <input
                    className="admin-input"
                    value={content.ctaTestimonials.headingLine2}
                    onChange={(e) =>
                      updateField("ctaTestimonials", "headingLine2", e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="admin-field" style={{ marginTop: 16 }}>
                <label className="admin-label">Subtext</label>
                <input
                  className="admin-input"
                  value={content.ctaTestimonials.subtext}
                  onChange={(e) => updateField("ctaTestimonials", "subtext", e.target.value)}
                />
              </div>

              {content.ctaTestimonials.testimonials.map((t, idx) => (
                <div key={t.id} className="admin-subcard">
                  <div className="admin-subcard-title">Testimonial {idx + 1}</div>
                  <div className="admin-grid-2">
                    <div className="admin-field">
                      <label className="admin-label">Name</label>
                      <input
                        className="admin-input"
                        value={t.name}
                        onChange={(e) =>
                          updateArrayItem(
                            "ctaTestimonials",
                            "testimonials",
                            idx,
                            "name",
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <div className="admin-field">
                      <label className="admin-label">Role</label>
                      <input
                        className="admin-input"
                        value={t.role}
                        onChange={(e) =>
                          updateArrayItem(
                            "ctaTestimonials",
                            "testimonials",
                            idx,
                            "role",
                            e.target.value
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="admin-field" style={{ marginTop: 12 }}>
                    <label className="admin-label">Quote</label>
                    <textarea
                      className="admin-textarea"
                      value={t.quote}
                      onChange={(e) =>
                        updateArrayItem(
                          "ctaTestimonials",
                          "testimonials",
                          idx,
                          "quote",
                          e.target.value
                        )
                      }
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="admin-section-card">
              <h2 className="admin-section-title">Footer</h2>
              <div className="admin-grid-2">
                <div className="admin-field">
                  <label className="admin-label">Left Text</label>
                  <input
                    className="admin-input"
                    value={content.footer.leftText}
                    onChange={(e) => updateField("footer", "leftText", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Center Text</label>
                  <input
                    className="admin-input"
                    value={content.footer.centerText}
                    onChange={(e) => updateField("footer", "centerText", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Right Text</label>
                  <input
                    className="admin-input"
                    value={content.footer.rightText}
                    onChange={(e) => updateField("footer", "rightText", e.target.value)}
                  />
                </div>
                <div className="admin-field">
                  <label className="admin-label">Copyright</label>
                  <input
                    className="admin-input"
                    value={content.footer.copyright}
                    onChange={(e) => updateField("footer", "copyright", e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="admin-save-bar">
              <button
                type="button"
                className="admin-btn-primary"
                onClick={handleSaveContent}
                disabled={contentSaving}
              >
                <FiSave size={15} />
                <span>{contentSaving ? "SAVING..." : "SAVE ALL CHANGES"}</span>
              </button>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="admin-grid-2">
            <div className="admin-section-card">
              <h2 className="admin-section-title">Update Admin Credentials</h2>
              {credMsg.text && (
                <div
                  className={`admin-alert ${
                    credMsg.type === "error" ? "admin-alert--error" : "admin-alert--success"
                  }`}
                >
                  {credMsg.text}
                </div>
              )}

              <form className="admin-form" onSubmit={handleUpdateCredentials}>
                <div className="admin-field">
                  <label className="admin-label">Current Password *</label>
                  <input
                    type="password"
                    required
                    className="admin-input"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="Enter current password"
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">Admin Email</label>
                  <input
                    type="email"
                    required
                    className="admin-input"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                  />
                </div>

                <div className="admin-field">
                  <label className="admin-label">New Password (leave blank to keep current)</label>
                  <input
                    type="password"
                    className="admin-input"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password"
                  />
                </div>

                <button type="submit" className="admin-btn-primary" disabled={credSaving}>
                  {credSaving ? "UPDATING..." : "UPDATE CREDENTIALS"}
                </button>
              </form>
            </div>

            <div className="admin-section-card">
              <h2 className="admin-section-title">Mailgun Email Service</h2>
              <p style={{ fontSize: 14, color: "#cfcfcf", lineHeight: 1.6, marginBottom: 16 }}>
                Status:{" "}
                <strong style={{ color: mailgunConfigured ? "#99CA5C" : "#fca5a5" }}>
                  {mailgunConfigured ? "Configured & Active" : "Pending .env.local Keys"}
                </strong>
              </p>
              <p style={{ fontSize: 13, color: "#9e9e9e", lineHeight: 1.6 }}>
                Set <code>MAILGUN_API_KEY</code>, <code>MAILGUN_DOMAIN</code>,{" "}
                <code>MAILGUN_FROM_EMAIL</code>, and <code>MAILGUN_TO_EMAIL</code> in{" "}
                <code>.env.local</code> to automatically email Gina whenever a visitor submits the
                contact modal. All submissions are also saved in MySQL.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
