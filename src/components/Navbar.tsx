import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="ed-header">
      <div className="ed-header-inner">
        <a
          href="#top"
          className="ed-brand"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#top');
          }}
        >
          {PROFILE.brand}
          <span className="ed-brand-dot" aria-hidden="true">.</span>
        </a>

        <nav className="ed-nav-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ed-nav-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
          <a href={PROFILE.resumeUrl} download className="ed-nav-link ed-nav-resume">
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            href="#contact"
            className="ed-nav-cta"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contact');
            }}
          >
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="ed-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="ed-nav-mobile" aria-label="Mobile navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="ed-mobile-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            href={PROFILE.resumeUrl}
            download
            className="ed-mobile-link"
            onClick={() => setMobileOpen(false)}
          >
            Resume
          </a>
          <a
            href="#contact"
            className="ed-mobile-link ed-mobile-cta"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contact');
            }}
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
