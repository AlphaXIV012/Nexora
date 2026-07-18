import React, { useState } from "react";

const navItems = [
  ["#features", "Expertise"],
  ["#about", "About"],
  ["#services", "Services"],
  ["#portfolio", "Work"],
  ["#testimonials", "Testimonials"],
  ["#team", "Team"],
  ["#contact", "Contact"],
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      id="menu"
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 px-4 py-[18px] shadow-nav backdrop-blur-xl transition-all duration-700"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a
          className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-slate-50 transition-colors duration-300 hover:text-cyan"
          href="#page-top"
        >
          Nexora
        </a>

        <div className="md:hidden">
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-panel/80 text-slate-50 transition hover:border-cyan hover:bg-panel"
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="space-y-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-slate-50"></span>
              <span className="block h-0.5 w-5 rounded-full bg-slate-50"></span>
              <span className="block h-0.5 w-5 rounded-full bg-slate-50"></span>
            </span>
          </button>
        </div>

        <ul
          id="primary-navigation"
          className={`absolute left-4 right-4 top-[72px] rounded-lg border border-white/10 bg-ink/95 p-4 shadow-2xl backdrop-blur-xl transition-all duration-300 md:static md:flex md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0 md:shadow-none ${
            isOpen
              ? "translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100"
          }`}
        >
          {navItems.map(([href, label]) => (
            <li key={href} className="list-none">
              <a
                href={href}
                className="group relative block py-3 font-display text-[15px] uppercase tracking-normal text-slate-200 transition duration-300 hover:-translate-y-0.5 hover:text-cyan md:py-0"
                onClick={() => setIsOpen(false)}
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-gradient-to-r from-cyan to-lime transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};
