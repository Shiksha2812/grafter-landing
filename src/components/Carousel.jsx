import { useCarousel } from "../hooks/useCarousel";
import ProductCard from "./ProductCard";

const Carousel = ({ items }) => {
  const itemsPerView = 3;

  const { index, next, prev, totalSlides } = useCarousel(
    items.length,
    itemsPerView
  );

  console.log("items length:", items.length);
  console.log("itemsPerView:", itemsPerView);
  console.log("totalSlides:", Math.ceil(items.length / itemsPerView));
  return (
    <div className="carousel-wrapper">

      <div className="carousel">
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${index * 100}%)`
          }}
        >
          {items.map((item, i) => (
            <div className="carousel-item" key={i}>
              <ProductCard data={item} />
            </div>
          ))}
        </div>
      </div>

      {totalSlides > 1 && (
        <div className="button-wrapper">
          <button onClick={prev} disabled={index === 0}>
            <img src="/images/leftArrow.png" alt="Left Arrow" />
          </button>
          <button onClick={next} disabled={index === totalSlides - 1}>
            <img src="/images/rightArrow.png" alt="Right Arrow" />
          </button>
        </div>
      )}

    </div>
  );
};

export default Carousel;