import { useRef, useState, useContext } from "react";
import BestSellersBanner from "./bestsellersBanner";
import ProductCard from "../ProductCard";
import BrandLoader from "../BrandLoader";
import { ProductsContext } from "../../context/ProductContext";

export default function BestSellers() {
  const { products, API_URL, loading } = useContext(ProductsContext);

  const bestSellers = (products || [])
    .filter((item) => item.Category?.name === "Best Sellers")
    .slice(0, 8);

  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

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
      className="bestsellers-section container-fluid px-0 landing-section"
      aria-labelledby="bestsellers-title"
    >
      <div className="section-header bestsellers-header">
        <h2 id="bestsellers-title" className="bestsellers-heading mb-0">
          Bestsellers
        </h2>

        <p className="section-sub bestsellers-sub">
          Discover this season’s favorites and refresh your style with looks
          you’ll wear on repeat.
        </p>
      </div>
      <BestSellersBanner />
      {loading ? (
        <BrandLoader label="Loading bestsellers..." />
      ) : (
        <>
          <div
            className="bestsellers-track"
            ref={trackRef}
            onScroll={handleScroll}
          >
            {bestSellers.map((product) => (
              <div
                className="bestsellers-slide"
                key={product._id || product.id}
              >
                <ProductCard product={product} API_URL={API_URL} />
              </div>
            ))}
          </div>
          <div className="bestsellers-dots">
            {bestSellers.map((product, index) => (
              <button
                key={product._id || product.id}
                type="button"
                className={`bestsellers-dot ${
                  activeIndex === index ? "active" : ""
                }`}
                onClick={() => scrollToCard(index)}
                aria-label={`Go to product ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}