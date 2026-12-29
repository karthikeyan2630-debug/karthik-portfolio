import { useState } from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import ContactForm from '../UI/ContactForm';
import SceneDecor from '../SceneDecor';

export default function SceneContact() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="zi-scene-inner zi-contact-layout">
      <SceneDecor variant="dark" />
      <div className="zi-contact-top">
        <p className="zi-eyebrow zi-eyebrow--dark zi-reveal-item">07 / CONTACT</p>
        <h2 className="zi-contact-headline zi-reveal-line">Let&apos;s build yours next.</h2>

        <div className="zi-contact-actions zi-reveal-item">
          <a href={`mailto:${PROFILE.email}`} className="zi-btn-accent">
            <Mail size={16} />
            <span>Email {PROFILE.email}</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="zi-btn-outline-dark"
          >
            <span>GitHub</span>
            <ArrowUpRight size={15} />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="zi-btn-outline-dark"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={15} />
          </a>
          <a href={PROFILE.resumeUrl} download className="zi-btn-outline-dark">
            <span>Resume</span>
            <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="zi-btn-outline-dark"
            onClick={() => setShowForm((v) => !v)}
          >
            {showForm ? 'Hide enquiry form' : 'Project enquiry form'}
          </button>
        </div>

        {showForm && (
          <div className="zi-contact-form-box">
            <ContactForm />
          </div>
        )}
      </div>

      <div className="zi-contact-wordmark zi-wordmark-rise" aria-hidden="true">
        {PROFILE.fullUpper}
      </div>
    </div>
  );
}
