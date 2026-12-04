import TopPicksBanner from "./TopPicksBanner";
import ProductCard from "../ProductCard";
import { ProductsContext } from "../../context/ProductContext";
import { useContext, useState, useRef } from "react";

export default function TopPicks() {
  const { products, API_URL } = useContext(ProductsContext);

  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const selectedCategories = [
    "Casual Pret",
    "Formal Wear",
    "Luxury Pret",
    "Embroidered Collection",
  ];

  const topPicks = selectedCategories.flatMap((category) =>
    (products || [])
      .filter((product) => product.Category?.name === category)
      .slice(0, 2),
  );

  const getStep = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return 0;

    return track.children[0].getBoundingClientRect().width + 15;
  };

  const scrollToCard = (index) => {
    const track = trackRef.current;
    if (!track) return;

    track.scrollTo({
      left: getStep() * index,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;

    const step = getStep();

    if (step) {
      setActiveIndex(Math.round(track.scrollLeft / step));
    }
  };

  return (
    <section
      className="top-picks-section container-fluid px-0 landing-section"
      aria-labelledby="top-picks-title"
    >
      <div className="section-header top-picks-header">
        <h1 id="top-picks-title" className="top-picks-heading mb-0">
          Top Picks for You
        </h1>

        <p className="section-sub top-picks-sub">
          We've handpicked the styles we know you'll love. Explore what's
          trending now.
        </p>
      </div>

      <TopPicksBanner />

      <div
        className="bestsellers-track mt-5"
        ref={trackRef}
        onScroll={handleScroll}
      >
        {topPicks.map((product) => (
          <div className="bestsellers-slide" key={product._id}>
            <ProductCard product={product} API_URL={API_URL} />
          </div>
        ))}
      </div>

      <div className="bestsellers-dots">
        {topPicks.map((product, index) => (
          <button
            key={product._id}
            type="button"
            className={`bestsellers-dot ${
              activeIndex === index ? "active" : ""
            }`}
            onClick={() => scrollToCard(index)}
            aria-label={`Go to product ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
