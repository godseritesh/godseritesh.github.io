import { Copy } from 'lucide-react';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { getResume } from '../data/resumeLoader';

const { personal, links } = getResume();

export default function Contact() {
  const [feedback, setFeedback] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(personal.email);
      setFeedback('Email address copied');
    } catch {
      setFeedback('Copy unavailable. You can select the email address above.');
    }
  }

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get('subject')).trim() || `Contact from ${data.get('name')}`;
    const body = `Name: ${data.get('name')}\r\nEmail: ${data.get('email')}\r\n\r\n${data.get('message')}`;
    window.location.href = `mailto:${personal.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <div className="frame page">
      <header className="page-header"><h1>Contact</h1></header>
      <section className="split-section contact-layout">
        <div>
          <h2>Email</h2>
          <a className="text-link email-link" href={`mailto:${personal.email}`}>{personal.email}</a>
          <p className="meta">{personal.location}</p>
          <div className="actions">
            <button type="button" className="button" onClick={copyEmail}>Copy email <Copy /></button>
            <a className="text-link" href={links.linkedin}>LinkedIn</a>
          </div>
          <p className="meta" role="status">{feedback}</p>
        </div>
        <form className="contact-form" onSubmit={openDraft}>
          <h2>Write a message</h2>
          <label>Name<input name="name" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Subject <span className="meta">(optional)</span><input name="subject" /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          <button className="button primary" type="submit">Open email draft</button>
        </form>
      </section>
    </div>
  );
}
