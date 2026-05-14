import React from "react";

type CarouselProps = {
  children: React.ReactNode;
  className?: string;
};

const Carousel = ({ children, className = "" }: CarouselProps) => {
  return (
    <section className={`w-full overflow-hidden ${className}`}>
      <div className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar items-start px-2 py-1">
        {children}
      </div>
    </section>
  );
};

export default Carousel;
