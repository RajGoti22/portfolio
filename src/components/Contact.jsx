import { useState } from 'react';
import { contactInfo } from '../data/portfolioData';
import './Contact.css';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(contactInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${formData.name.trim() || 'a visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    // Opens the visitor's default email app prefilled with the message.
    // To submit directly to your inbox without opening an email client,
    // replace this block with a POST request to a Formspree or Web3Forms endpoint.
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section className="section contact" id="contact">
      <div className="contact-layout">
        <div className="contact-copy reveal-left">
          <div className="section-label">Contact / 06</div>
          <h2 className="contact-heading">
            <span className="c-line c-line-1">Have an opportunity?</span>
            <span className="c-line c-line-2">Project in mind?</span>
            <span className="c-line c-line-3">Have a role for me?</span>
          </h2>
          <p className="contact-subtitle">
            Every great product starts with a conversation.{' '}
            <em>Let&apos;s begin there.</em>
          </p>

          <div className="contact-email-cta">
            <span className="contact-mono-label">DIRECT EMAIL</span>
            <div className="contact-email-row">
              <a
                href={`mailto:${contactInfo.email}`}
                className="contact-email-link"
              >
                {contactInfo.email}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="contact-copy-btn"
                title="Copy email"
                aria-label="Copy email address"
              >
                {copied ? (
                  <span className="contact-copied">Copied!</span>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="contact-elsewhere">
            <span className="contact-mono-label">Elsewhere</span>
            <div className="contact-elsewhere-links">
              <a href={contactInfo.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <a href={contactInfo.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        <div className="contact-content reveal" style={{ '--delay': '120ms' }}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <label className="contact-field">
                <span className="contact-mono-label">Name</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                />
              </label>
              <label className="contact-field">
                <span className="contact-mono-label">Email</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                />
              </label>
            </div>

            <label className="contact-field">
              <span className="contact-mono-label">Message</span>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about the role, project, or team..."
              />
            </label>

            <div className="contact-form-actions">
              <button type="submit" className="contact-talk-btn">
                Send message <span className="contact-arrow" aria-hidden="true">→</span>
              </button>
              <span className="contact-form-note">
                {submitted
                  ? 'Opening your email app with this message ready to send.'
                  : 'Opens your email app pre-filled with your message.'}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
