import { useState } from "react";
import { NavLink } from "react-router-dom";

const portfolioLinks = [
  { to: "/portfolio#recipes", label: "Recipes" },
  { to: "/portfolio#events", label: "Events & Activities" },
  { to: "/portfolio#media-kit", label: "Media Kit" },
  { to: "/portfolio#trainings", label: "Trainings & Education" },
  { to: "/portfolio#gallery", label: "Gallery" },
  { to: "/portfolio#collaborations", label: "Collaborations" },
  { to: "/portfolio#speaking", label: "Speaking Engagements" },
  { to: "/portfolio#career", label: "Career" },
  { to: "/portfolio#consultancy", label: "Consultancy" },
  { to: "/portfolio#testimonials", label: "Testimonials" },
];

function linkClass({ isActive }) {
  return `text-sm tracking-wide transition-colors ${
    isActive ? "text-ember" : "text-char/80 hover:text-ember"
  }`;
}

export default function Nav() {
  const [portfolioOpen, setPortfolioOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-parchment/95 backdrop-blur border-b border-char/10">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <NavLink to="/" className="flex items-center">
          <img src="/brand/logo-dark.png" alt="Chef Walis" className="h-14 w-auto" />
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" className={linkClass}>
            About Me
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setPortfolioOpen(true)}
            onMouseLeave={() => setPortfolioOpen(false)}
          >
            <NavLink to="/portfolio" className={linkClass}>
              Portfolio
            </NavLink>
            {portfolioOpen && (
              <div className="absolute left-0 top-full pt-3 w-56">
                <ul className="bg-char text-parchment shadow-xl py-2">
                  {portfolioLinks.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.to}
                        className="block px-4 py-2 text-sm hover:bg-ember/90 transition-colors"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <NavLink to="/services" className={linkClass}>
            Services
          </NavLink>
        </nav>

        <div className="hidden md:block">
          <NavLink
            to="/booking"
            className="border border-ember text-ember px-5 py-2 text-sm tracking-wide hover:bg-ember hover:text-parchment transition-colors"
          >
            Book Now
          </NavLink>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-char"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {mobileOpen ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-char/10 bg-parchment px-6 py-4 flex flex-col gap-4">
          <NavLink to="/" onClick={() => setMobileOpen(false)} className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/about" onClick={() => setMobileOpen(false)} className={linkClass}>
            About Me
          </NavLink>
          <NavLink to="/portfolio" onClick={() => setMobileOpen(false)} className={linkClass}>
            Portfolio
          </NavLink>
          <NavLink to="/services" onClick={() => setMobileOpen(false)} className={linkClass}>
            Services
          </NavLink>
          <NavLink
            to="/booking"
            onClick={() => setMobileOpen(false)}
            className="border border-ember text-ember px-5 py-2 text-sm text-center w-fit"
          >
            Book Now
          </NavLink>
        </nav>
      )}
    </header>
  );
}
