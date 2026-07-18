import React from "react";

export const Team = (props) => {
  return (
    <section id="team" className="px-6 py-[76px] text-center md:py-[105px]">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl">
          <h2 className="font-display text-4xl font-extrabold text-slate-50">
            Delivery Team
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
          <p className="mt-6 text-lg leading-8 text-muted">
            Consultants, engineers, and operators who stay close to the work
            from discovery through launch.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`}>
                  <div className="min-h-[285px] rounded-lg border border-white/10 bg-panel/80 px-6 py-9 shadow-glass transition-all duration-300 motion-safe:animate-fade-up hover:-translate-y-2 hover:border-cyan/50 hover:shadow-glass-hover">
                    <img
                      src={d.img}
                      alt={d.name}
                      className="mx-auto h-44 w-44 rounded-full border-2 border-cyan/35 object-cover contrast-105 grayscale-[0.12]"
                    />
                    <div className="pt-6">
                      <h4 className="font-display text-lg font-semibold text-slate-50">
                        {d.name}
                      </h4>
                      <p className="mt-2 text-sm text-muted">{d.job}</p>
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </section>
  );
};
