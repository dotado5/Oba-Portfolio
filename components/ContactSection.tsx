"use client";

import { useState, type FormEvent, type ChangeEvent, type JSX } from "react";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/data";
import type { ContactFormState } from "@/lib/types";

// ─── Social icon SVGs ─────────────────────────────────────────────────────────

const SOCIAL_ICONS: Record<string, JSX.Element> = {
  LinkedIn: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  Twitter: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  Behance: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.7zm-7.249-4h4.249c-.106-1.381-1.031-2.027-2.064-2.027-1.063 0-1.932.646-2.185 2.027zM8 12.449c1.71 0 2.516-.945 2.516-2.147C10.516 9.095 9.71 8.5 8 8.5H4.5v3.949H8zm-.277 5.8H4.5v-4.3h3.39c1.858 0 2.678 1.009 2.678 2.139C10.568 17.179 9.748 18.249 7.723 18.249zM0 4h12v16H0z" />
    </svg>
  ),
  Dribbble: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.816zm-11.62-2.073c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.176zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702-1.81-1.61-4.19-2.586-6.795-2.586-.822 0-1.62.1-2.4.285zm10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.386z" />
    </svg>
  ),
};

const INITIAL_FORM: ContactFormState = { name: "", email: "", message: "" };

export default function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <section id="contact" className="section contact-section">
      <h2 className="section__heading">Get in touch</h2>

      <div className="contact-grid">
        {/* ── Left: info & socials ── */}
        <div className="contact-info">
          <p className="contact-info__lead">
            Have a project in mind or want to discuss a design opportunity?
            I&apos;d love to hear from you. Let&apos;s create something great
            together.
          </p>

          {/* Social icons */}
          <div className="social-row" role="list">
            {SOCIAL_LINKS.map(({ name, href }) => (
              <a
                key={name}
                id={`social-${name.toLowerCase()}`}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="social-icon"
                role="listitem"
              >
                {SOCIAL_ICONS[name]}
              </a>
            ))}
          </div>

          {/* Email */}
          <div className="contact-info__email-wrap">
            <span className="contact-info__email-label">Email</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-info__email"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        {/* ── Right: form ── */}
        <form
          id="contact-form"
          onSubmit={handleSubmit}
          className="contact-form"
          noValidate
        >
          <div className="form-field">
            <label htmlFor="contact-name" className="form-field__label">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              className="form-field__input"
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-email" className="form-field__label">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              required
              className="form-field__input"
            />
          </div>

          <div className="form-field">
            <label htmlFor="contact-message" className="form-field__label">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me about your project..."
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="form-field__input form-field__input--textarea"
            />
          </div>

          <button
            id="contact-submit-btn"
            type="submit"
            className={`btn-submit${submitted ? " btn-submit--sent" : ""}`}
          >
            {submitted ? "Message sent ✓" : "Send message"}
          </button>
        </form>
      </div>
    </section>
  );
}
