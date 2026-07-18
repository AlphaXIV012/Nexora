import React from "react";

export const Features = (props) => {
  return (
    <section id="features" className="px-6 py-[76px] text-center md:py-[105px]">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl">
          <h2 className="font-display text-4xl font-extrabold text-slate-50">
            What We Do
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
        </div>
        <div className="flex flex-col items-stretch gap-6 md:flex-row md:flex-wrap lg:flex-nowrap">
          {props.data
            ? props.data.map((d, i) => (
                <div
                  key={`${d.title}-${i}`}
                  className="group min-h-[285px] flex-1 basis-full rounded-lg border border-white/10 bg-panel/80 px-6 py-9 shadow-glass backdrop-blur transition duration-300 motion-safe:animate-fade-up hover:-translate-y-1 md:basis-[calc(50%-0.75rem)] lg:basis-0 hover:border-cyan/50 hover:scale-[1.02]"
                >
                  <i
                    className={`${d.icon} mb-5 inline-flex h-[78px] w-[78px] items-center justify-center rounded-lg bg-gradient-to-br from-cyan to-lime text-[34px] text-ink shadow-cyan transition duration-300`}
                  ></i>
                  <h3 className="font-display text-xl font-semibold text-slate-50">
                    {d.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-7 text-muted">
                    {d.text}
                  </p>
                </div>
              ))
            : "Loading..."}
        </div>
      </div>
    </section>
  );
};
