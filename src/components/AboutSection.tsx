import { MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function AboutSection() {
  return (
    <section id="about" className="ed-section ed-reveal">
      <div className="ed-container ed-about-grid">
        <div>
          <div className="ed-eyebrow">ABOUT ME</div>
          <h2 className="ed-section-title">Engineering with clarity and purpose.</h2>
          <p className="ed-about-lead">{PROFILE.aboutIntro}</p>
          <div className="ed-location-pill">
            <MapPin size={14} aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>
        </div>

        <div className="ed-about-cards">
          {PROFILE.aboutHighlights.map((item) => (
            <div key={item.title} className="ed-about-card">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
