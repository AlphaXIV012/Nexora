import { Image } from "./image";
import React from "react";

export const Gallery = (props) => {
  return (
    <section id="portfolio" className="px-6 py-[76px] text-center md:py-[105px]">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-3xl">
          <h2 className="font-display text-4xl font-extrabold text-slate-50">
            Selected Work
          </h2>
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan to-lime"></div>
          <p className="mt-6 text-lg leading-8 text-muted">
            Product patterns we deliver for organizations across sectors.
          </p>
        </div>
        <div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {props.data
              ? props.data.map((d, i) => (
                  <div key={`${d.title}-${i}`}>
                    <Image
                      title={d.title}
                      largeImage={d.largeImage}
                      smallImage={d.smallImage}
                    />
                  </div>
                ))
              : "Loading..."}
          </div>
        </div>
      </div>
    </section>
  );
};
