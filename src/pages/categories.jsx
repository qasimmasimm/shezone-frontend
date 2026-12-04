
import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import BrandLoader from "../components/BrandLoader";
import { ProductsContext } from "../context/ProductContext";
import { CategoryContext } from "../context/categoriesContext";
import { slugify } from "../utils/urlHelpers";

export default function Categories() {
  const { slug } = useParams();

  const { products, API_URL, loading } = useContext(ProductsContext);
  const { category } = useContext(CategoryContext);

  const selectedCategory = (category || []).find(
    (item) => slugify(item.slug || item.name) === slug
  );

  const isSpecialSale = !selectedCategory && slug === "sale";
  const isSpecialNew = !selectedCategory && slug === "new-arrivals";
  const isSpecialAll = !selectedCategory && slug === "collections";

  const filteredProducts = (products || []).filter((product) => {
    if (selectedCategory) {
      return (
        product.Category?._id === selectedCategory._id ||
        slugify(product.Category?.name) === slug
      );
    }
    if (isSpecialSale) {
      return (
        Number(product.discountPercentage) > 0 ||
        (product.originalPrice && product.originalPrice > product.price)
      );
    }
    if (isSpecialNew || isSpecialAll) {
      return true;
    }
    return false;
  });

  if (loading) {
    return <BrandLoader fullHeight label="Loading category..." />;
  }

  const pageTitle = selectedCategory?.name
    || (isSpecialSale ? "Sale" : isSpecialNew ? "New Arrivals" : isSpecialAll ? "Collections" : null);

  if (!pageTitle) {
    return (
      <div className="container py-5 px-4 text-center">
        <h1 className="mb-3">Category Not Found</h1>
        <Link to="/shop" className="btn btn-dark rounded-0 px-4 py-2">
          Browse All Products
        </Link>
      </div>
    );
  }

  return (
    <section className="container-fluid p-4 py-md-5">
      <nav aria-label="breadcrumb" className="mb-3">
        <ol className="breadcrumb small mb-0">
          <li className="breadcrumb-item">
            <Link to="/" className="text-secondary text-decoration-none fs-6">
              Home
            </Link>
          </li>
          <li className="breadcrumb-item">
            <Link to="/shop" className="text-secondary text-decoration-none fs-6">
              Shop
            </Link>
          </li>
          <li className="breadcrumb-item active text-dark fs-6" aria-current="page">
            {pageTitle}
          </li>
        </ol>
      </nav>

      <div className="section-header px-0">
        <h1 className="mb-0">{pageTitle}</h1>
        <p className="section-sub">Explore our {pageTitle} collection.</p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3 g-md-4">
          {filteredProducts.map((product) => (
            <div className="col" key={product._id || product.id}>
              <ProductCard product={product} API_URL={API_URL} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center py-5 text-secondary">
          No products available in this category.
        </p>
      )}
    </section>
  );
}
