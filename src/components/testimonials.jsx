import React from "react";

export const Testimonials = (props) => {
  return (
    <section
      id="testimonials"
      className="bg-white/[0.025] px-6 py-[76px] md:py-[105px]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="font-display text-4xl font-extrabold text-slate-50">
            What our clients say
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {props.data
            ? props.data.map((d, i) => (
                <div key={`${d.name}-${i}`}>
                  <div className="min-h-[180px] rounded-lg border border-white/10 bg-panel/80 p-6 shadow-glass transition-all duration-300 motion-safe:animate-fade-up hover:-translate-y-2 hover:border-cyan/50 hover:shadow-glass-hover">
                    <div className="flex items-start gap-4">
                      <img
                        src={d.img}
                        alt=""
                        className="h-16 w-16 shrink-0 rounded-full border-2 border-cyan/35 object-cover contrast-105 grayscale-[0.12]"
                      />
                      <div>
                        <i className="fa fa-quote-left mb-3 block text-2xl text-cyan/35"></i>
                        <p className="text-sm italic leading-7 text-slate-200">
                          "{d.text}"
                        </p>
                        <div className="mt-3 text-[15px] font-semibold text-cyan">
                          - {d.name}
                        </div>
                      </div>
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
