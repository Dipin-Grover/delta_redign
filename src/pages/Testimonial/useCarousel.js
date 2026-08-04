import { useState } from "react";

export default function useCarousel(totalSlides) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const previous = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  return {
    currentIndex,
    next,
    previous,
  };
}