import { useRef } from "react";
import useCarousel from "./useCarousel";
import TestimonialCard from "./TestimonialCard";

export default function Carousel({ testimonials }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const { currentIndex, next, previous } = useCarousel(
    testimonials.length
  );

  return (
    <div className="relative mt-20">
      {/* Left Button */}
      <button
        onClick={previous}
        className="absolute left-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black px-4 py-2 text-white"
      >
        ←
      </button>

      {/* Right Button */}
      <button
        onClick={next}
        className="absolute right-0 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black px-4 py-2 text-white"
      >
        →
      </button>

      {/* Viewport */}
      <div
        ref={viewportRef}
        className="overflow-hidden"
      >
        {/* Track */}
        <div
          ref={trackRef}
          className="flex gap-8 transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 452}px)`,
          }}
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
            />
          ))}
        </div>
      </div>
    </div>
  );
}