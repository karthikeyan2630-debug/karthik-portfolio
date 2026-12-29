import { Cloud, Code2, Database, Server } from 'lucide-react';
import { SKILL_GROUPS, type SkillGroup } from '../data/portfolio';

const CATEGORY_ICON: Record<SkillGroup['category'], typeof Code2> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  'Cloud & DevOps': Cloud,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="ed-section ed-reveal">
      <div className="ed-container">
        <div className="ed-section-head">
          <div className="ed-eyebrow">TECHNICAL EXPERTISE</div>
          <h2 className="ed-section-title">Technologies I Build With</h2>
          <p className="ed-section-sub">
            A full-stack toolkit spanning modern interfaces, backend APIs, relational/document databases, and cloud deployments.
          </p>
        </div>

        <div className="ed-skills-grid">
          {SKILL_GROUPS.map((group) => {
            const Icon = CATEGORY_ICON[group.category];
            return (
              <div key={group.category} className="ed-skill-card">
                <div className="ed-skill-card-head">
                  <span className="ed-skill-icon-box" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3>{group.category}</h3>
                </div>

                <ul className="ed-skill-list">
                  {group.items.map((item) => (
                    <li key={item} className="ed-skill-pill">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
