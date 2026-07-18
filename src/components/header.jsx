import React from "react";

export const Header = (props) => {
  return (
    <header
      id="header"
      className="relative min-h-screen bg-[linear-gradient(120deg,rgba(4,7,13,0.92),rgba(8,18,29,0.74)),url('/img/intro-bg.jpg')] bg-cover bg-center"
    >
      <div className="min-h-screen bg-[linear-gradient(180deg,rgba(7,10,18,0.22),rgba(7,10,18,0.94)),radial-gradient(circle_at_28%_36%,rgba(57,214,214,0.24),transparent_30%)]">
        <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center px-6 pb-32 pt-52 text-center md:pt-[290px] lg:pb-[170px]">
          <div className="max-w-5xl motion-safe:animate-rise-in">
            <p className="mb-5 inline-flex rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.22em] text-cyan">
              Web and mobile delivery partner
            </p>
            <h1 className="font-display text-[42px] font-bold leading-[1.02] text-slate-50 sm:text-6xl lg:text-[82px]">
              {props.data ? props.data.title : "Loading"}
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
              {props.data ? props.data.paragraph : "Loading"}
            </p>
            <a
              href="#features"
              className="mt-12 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-cyan to-blue px-9 py-4 font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-white shadow-cta transition duration-300 hover:-translate-y-1 hover:from-lime hover:to-cyan hover:text-ink hover:shadow-cta-hover"
            >
              Explore Expertise
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
