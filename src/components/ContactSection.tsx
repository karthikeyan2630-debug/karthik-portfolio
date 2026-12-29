import { ArrowUpRight, Briefcase, Code2, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ContactForm from './UI/ContactForm';

export default function ContactSection() {
  return (
    <section id="contact" className="ed-section ed-reveal">
      <div className="ed-container ed-contact-grid">
        <div>
          <div className="ed-eyebrow">CONTACT</div>
          <h2 className="ed-contact-title">{PROFILE.contactHeading}</h2>
          <p className="ed-section-sub">
            Available for full-time engineering roles, freelance product builds, and SaaS collaborations.
          </p>

          <div className="ed-contact-links">
            <a href={`mailto:${PROFILE.email}`} className="ed-contact-link-card">
              <Mail size={18} className="ed-accent-icon" aria-hidden="true" />
              <div>
                <span className="ed-meta-label">Email</span>
                <strong>{PROFILE.email}</strong>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-contact-link-card"
            >
              <Briefcase size={18} className="ed-accent-icon" aria-hidden="true" />
              <div>
                <span className="ed-meta-label">LinkedIn</span>
                <strong>Connect on LinkedIn</strong>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-contact-link-card"
            >
              <Code2 size={18} className="ed-accent-icon" aria-hidden="true" />
              <div>
                <span className="ed-meta-label">GitHub</span>
                <strong>github.com/karthikeyan2630-debug</strong>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="ed-contact-form-wrap">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
