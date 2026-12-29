import { EXPERIENCE_TIMELINE } from '../data/portfolio';

export default function ExperienceSection() {
  return (
    <section id="experience" className="ed-section ed-reveal">
      <div className="ed-container">
        <div className="ed-section-head">
          <div className="ed-eyebrow">EXPERIENCE &amp; ACHIEVEMENTS</div>
          <h2 className="ed-section-title">Verified Milestones</h2>
        </div>

        <div className="ed-timeline">
          {EXPERIENCE_TIMELINE.map((item) => (
            <div key={item.organization} className="ed-timeline-row">
              <div className="ed-timeline-left">
                <span className="ed-timeline-year">{item.year}</span>
                <span className="ed-timeline-type">{item.type}</span>
              </div>

              <div className="ed-timeline-body">
                <h3>{item.title}</h3>
                <div className="ed-timeline-org">
                  {item.organization} · {item.location}
                </div>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
