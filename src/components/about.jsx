import React from "react";

export const About = (props) => {
  return (
    <section id="about" className="px-6 py-[76px] md:py-[105px]">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <img
              src="img/about.jpg"
              className="w-full rounded-lg border border-white/10 bg-panel/80 shadow-glass saturate-90 contrast-105"
              alt="Consulting team reviewing application plans"
            />
          </div>
          <div>
            <div>
              <h2 className="font-display text-4xl font-extrabold text-slate-50">
                About Nexora
              </h2>
              <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
              <p className="my-8 text-[15px] leading-8 text-muted">
                {props.data ? props.data.paragraph : "loading..."}
              </p>
              <h3 className="mb-6 font-display text-2xl font-semibold text-slate-50">
                Why Organizations Choose Us
              </h3>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <ul className="space-y-3">
                    {props.data
                      ? props.data.Why.map((d, i) => (
                          <li
                            key={`${d}-${i}`}
                            className="flex items-center gap-3 text-slate-200"
                          >
                            <i className="fa fa-check text-xs text-lime"></i>
                            <span>{d}</span>
                          </li>
                        ))
                      : "loading"}
                  </ul>
                </div>
                <div>
                  <ul className="space-y-3">
                    {props.data
                      ? props.data.Why2.map((d, i) => (
                          <li
                            key={`${d}-${i}`}
                            className="flex items-center gap-3 text-slate-200"
                          >
                            <i className="fa fa-check text-xs text-lime"></i>
                            <span>{d}</span>
                          </li>
                        ))
                      : "loading"}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
