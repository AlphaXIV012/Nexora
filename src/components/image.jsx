import React from "react";

export const Image = ({ title, largeImage, smallImage }) => {
  return (
    <div>
      <div className="group overflow-hidden rounded-lg border border-white/10 bg-panel shadow-glass transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:border-cyan/50 hover:shadow-glass-hover">
        <a
          href={largeImage}
          title={title}
          data-lightbox-gallery="gallery1"
          className="relative block"
        >
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-r from-blue/80 to-cyan/80 opacity-0 transition duration-500 group-hover:opacity-100">
            <h4 className="translate-y-full px-6 font-display text-lg font-semibold uppercase tracking-wide text-slate-50 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {title}
            </h4>
          </div>
          <img src={smallImage} className="block w-full" alt={title} />
        </a>
      </div>
    </div>
  );
};
