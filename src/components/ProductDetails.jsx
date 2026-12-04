import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import Accordion from "react-bootstrap/Accordion";
import { ProductsContext } from "../context/ProductContext";
import { getCategoryPath, getImageUrl } from "../utils/urlHelpers";

export default function ProductDetails({ product, API_URL }) {
  const { addToCart } = useContext(ProductsContext);
  const sizes = product?.sizes || [];
  const [selectedSize, setSelectedSize] = useState(sizes[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [zoom, setZoom] = useState({});

  if (!product) return null;

  const images = product.images || [];
  const stock = Number(product.stock ?? 0);
  const isOutOfStock = product.stock !== undefined && stock <= 0;
  const maxQty = product.stock !== undefined && stock > 0 ? stock : 99;

  const handleZoom = (e, index) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoom((prev) => ({
      ...prev,
      [index]: { x, y },
    }));
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product, quantity, selectedSize || sizes[0] || "One Size");
  };

  return (
    <section className="product-details-page">
      <div className="row g-0">
        <div className="col-lg-7">
          <div className="product-image-grid">
            {images.map((image, index) => (
              <div
                className="product-image-card"
                key={index}
                onMouseMove={(e) => handleZoom(e, index)}
                onMouseLeave={() =>
                  setZoom((prev) => ({
                    ...prev,
                    [index]: null,
                  }))
                }
              >
                <img
                  src={getImageUrl(image, API_URL)}
                  alt={`${product.name} - View ${index + 1}`}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  style={{
                    transform: zoom[index] ? "scale(1.8)" : "scale(1)",
                    transformOrigin: zoom[index]
                      ? `${zoom[index].x}% ${zoom[index].y}%`
                      : "center",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-5">
          <div className="product-info">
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
                {product.Category?.name && (
                  <li className="breadcrumb-item">
                    <Link
                      to={getCategoryPath(product.Category)}
                      className="text-secondary text-decoration-none fs-6"
                    >
                      {product.Category.name}
                    </Link>
                  </li>
                )}
                <li className="breadcrumb-item active text-dark fs-6" aria-current="page">
                  {product.name}
                </li>
              </ol>
            </nav>

            <h1 className="product-title">{product.name}</h1>

            <div className="d-flex align-items-center gap-3 flex-wrap mb-2">
              <p className="product-price mb-0">
                PKR {Number(product.price || 0).toLocaleString("en-PK")}
              </p>
              {product.originalPrice && (
                <span className="text-secondary text-decoration-line-through small">
                  PKR {Number(product.originalPrice).toLocaleString("en-PK")}
                </span>
              )}
              {Number(product.discountPercentage) > 0 && (
                <span className="badge bg-danger rounded-0">
                  -{Math.round(Number(product.discountPercentage))}% OFF
                </span>
              )}
            </div>

            {product.stock !== undefined && (
              <div className="mb-4">
                {isOutOfStock ? (
                  <span className="badge bg-danger-subtle text-danger border border-danger-subtle rounded-0 fw-medium">
                    Out of Stock
                  </span>
                ) : (
                  <span className="badge bg-success-subtle text-success border border-success-subtle rounded-0 fw-medium">
                    In Stock ({stock} available)
                  </span>
                )}
              </div>
            )}

            {sizes.length > 0 && (
              <div className="product-size-section">
                <div className="size-heading">
                  <span>Select Size</span>
                  <Link to="/size-guide" className="size-guide-link">
                    Size Guide
                  </Link>
                </div>
                <div className="product-sizes">
                  {sizes.map((size) => (
                    <button
                      type="button"
                      key={size}
                      className={`size-option ${
                        selectedSize === size ? "selected" : ""
                      }`}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="product-purchase-row">
              <div className="quantity-box">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={isOutOfStock}
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                >
                  −
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  disabled={isOutOfStock}
                  onClick={() =>
                    setQuantity((prev) => Math.min(maxQty, prev + 1))
                  }
                >
                  +
                </button>
              </div>
              <button
                type="button"
                className="add-cart-btn"
                disabled={isOutOfStock}
                onClick={handleAddToCart}
              >
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
            <Accordion className="product-accordion">
              <Accordion.Item eventKey="0">
                <Accordion.Header className="py-3">Description</Accordion.Header>
                <Accordion.Body>
                  {product.description || "Product description coming soon."}
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
