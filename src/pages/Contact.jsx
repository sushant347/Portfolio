import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { contactEmail, contactEmailLink } from '../contactDetails';

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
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
        <h2>Get in touch<span>.</span></h2>
        <div className="email-row">
          <a href={contactEmailLink}>{contactEmail} <ArrowUpRight /></a>
          <button className="icon-button" type="button" aria-label="Copy email address" onClick={copy}>
            {copyStatus === 'Email copied' ? <Check /> : <Copy />}
          </button>
        </div>
        <span className="copy-status" role="status">{copyStatus}</span>
        <div className="contact-links">
          <a href="tel:+9779869465432"><Phone /> +977 9869465432</a>
          <a href="https://wa.me/9779869465432"><MessageCircle /> WhatsApp</a>
          <a href="https://maps.app.goo.gl/hapy4M7LQySgM9yaA">Kathmandu, Nepal <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
