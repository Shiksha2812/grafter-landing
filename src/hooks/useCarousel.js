import { useState } from "react";

export const useCarousel = (length, itemsPerView) => {
  const totalSlides = Math.ceil(length / itemsPerView);

  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => {
      if (prev >= totalSlides - 1) return prev;
      return prev + 1;
    });
  };

  const prev = () => {
    setIndex((prev) => {
      if (prev <= 0) return 0;
      return prev - 1;
    });
  };

  return { index, next, prev, totalSlides };
};