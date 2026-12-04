import { useContext } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import BrandLoader from "../components/BrandLoader";
import { ProductsContext } from "../context/ProductContext";


export default function Discover() {
  const { products, API_URL, loading, loadingMore, hasMore, fetchMoreProducts } =
    useContext(ProductsContext);

  return (
    <section className="container-fluid p-4  py-md-5">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-secondary text-decoration-none fs-6">
              Home
            </Link>
          </li>
          <li className="breadcrumb-item active text-dark fs-6" aria-current="page">
            Shop
          </li>
        </ol>
      </nav>

      <div className="section-header px-0">
        <h1 className="mb-0">Discover All</h1>
        <p className="section-sub">
          Explore our complete collection of ready-to-wear, unstitched, and seasonal styles.
        </p>
      </div>

      {loading ? (
        <BrandLoader fullHeight label="Loading products..." />
      ) : products.length > 0 ? (
        <>
          <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-md-4">
            {products.map((product) => (
              <div className="col" key={product._id || product.id}>
                <ProductCard product={product} API_URL={API_URL} />
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="text-center mt-5">
              <button
                type="button"
                className="btn btn-dark rounded-0 px-4 py-2"
                onClick={fetchMoreProducts}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="text-center py-5 text-secondary">No products available.</p>
      )}
    </section>
  );
}