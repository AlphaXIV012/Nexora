import React from "react";

export const Services = (props) => {
  return (
    <section
      id="services"
      className="bg-[linear-gradient(135deg,rgba(57,214,214,0.10),rgba(107,140,255,0.12)),#0d1322] px-6 py-[76px] text-center md:py-[105px]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl">
          <h2 className="font-display text-4xl font-extrabold text-slate-50">
            Our Services
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
          <p className="mt-6 text-lg leading-8 text-muted">
            Strategy, engineering, deployment, and support for serious digital
            products.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {props.data
            ? props.data.map((d, i) => (
                <div
                  key={`${d.name}-${i}`}
                  className="min-h-[285px] rounded-lg border border-white/10 bg-panel/80 px-6 py-9 shadow-glass transition-all duration-300 motion-safe:animate-fade-up hover:-translate-y-2 hover:border-cyan/50 hover:shadow-glass-hover"
                >
                  <i
                    className={`${d.icon} mb-5 inline-flex h-[78px] w-[78px] items-center justify-center rounded-lg bg-gradient-to-br from-cyan to-lime text-[34px] text-ink shadow-cyan`}
                  ></i>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-slate-50">
                      {d.name}
                    </h3>
                    <p className="mt-4 text-[15px] leading-7 text-muted">
                      {d.text}
                    </p>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </section>
  );
};
