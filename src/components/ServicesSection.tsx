import { SERVICES } from '../data/portfolio';

export default function ServicesSection() {
  return (
    <section id="services" className="ed-section ed-reveal">
      <div className="ed-container">
        <div className="ed-section-head">
          <div className="ed-eyebrow">WHAT I BUILD</div>
          <h2 className="ed-section-title">Services</h2>
          <p className="ed-section-sub">
            From responsive marketing websites to multi-tenant SaaS backends and cloud deployments.
          </p>
        </div>

        <div className="ed-services-grid">
          {SERVICES.map((service) => (
            <div key={service.num} className="ed-service-card">
              <span className="ed-service-num">{service.num}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
