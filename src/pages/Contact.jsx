import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { contactEmail, contactEmailLink, gmailComposeLink } from '../contactDetails';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the email address to copy it.');
    }
  };

  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <h2>
          Have something useful to build<span>?</span>
        </h2>
        <p>Tell me what it needs to do. I’m open to internships, junior roles, and freelance projects.</p>
        <p>
          For freelance work, we agree on scope and milestones, review a working version together, then deploy
          it and walk through the handoff.
        </p>
        <div className="contact-grid">
          <div>
            <div className="email-row">
              <a href={contactEmailLink}>
                {contactEmail} <ArrowUpRight />
              </a>
              <button className="icon-button" type="button" aria-label="Copy email address" onClick={copy}>
                {copyStatus === 'Email copied' ? <Check /> : <Copy />}
              </button>
            </div>
            <span className="copy-status" role="status">
              {copyStatus}
            </span>
            <div className="contact-links">
              <a href="https://github.com/sushant347">
                GitHub <ArrowUpRight />
              </a>
              <a href="tel:+9779869465432">
                <Phone /> +977 9869465432
              </a>
              <a href="https://wa.me/9779869465432">
                <MessageCircle /> WhatsApp
              </a>
              <a href="https://maps.app.goo.gl/hapy4M7LQySgM9yaA">
                Kathmandu, Nepal <ArrowUpRight />
              </a>
            </div>
          </div>
          <form
            className="inquiry"
            onSubmit={(event) => {
              event.preventDefault();
              window.location.href = gmailComposeLink(subject, message);
            }}
          >
            <h3>Tell me about your project</h3>
            <label>
              Subject
              <input
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                required
                maxLength={150}
              />
            </label>
            <label>
              What would you like to build?
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                required
                rows={5}
                maxLength={4000}
              />
            </label>
            <button type="submit" className="button primary">
              Continue in Gmail <ArrowUpRight />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
