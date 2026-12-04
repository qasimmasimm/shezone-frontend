import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { TbShoppingBagPlus } from "react-icons/tb";
import { ProductsContext } from "../context/ProductContext";
import { getImageUrl, getProductPath } from "../utils/urlHelpers";

export default function ProductCard({ product, API_URL }) {
  const { addToCart, API_URL: contextApiUrl } = useContext(ProductsContext);
  const [imgLoaded, setImgLoaded] = useState(false);

  const apiUrl = API_URL || contextApiUrl;
  const productPath = getProductPath(product);
  const stock = Number(product.stock ?? 0);
  const isOutOfStock = product.stock !== undefined && stock <= 0;

  const discount =
    Number(product.discountPercentage) > 0
      ? Math.round(Number(product.discountPercentage))
      : product.originalPrice && product.originalPrice > product.price
        ? Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) *
              100,
          )
        : null;

  return (
    <article className="product-card h-100">
      <div className="position-relative overflow-hidden product-img-wrap">
        {!imgLoaded && (
          <div className="product-card-loader position-absolute inset-0 w-100 h-100 d-flex align-items-center justify-content-center">
            <img
              src="/L.png"
              alt="Loading"
              className="brand-loader-img"
              style={{ width: "68px", height: "auto" }}
            />
          </div>
        )}

        <Link to={productPath}>
          <img
            src={getImageUrl(product.images?.[0], apiUrl)}
            alt={product.name}
            className="w-100 object-fit-cover d-block product-img"
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgLoaded(true)}
          />
        </Link>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() => addToCart(product, 1)}
          className="btn btn-light position-absolute bottom-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center product-cart-btn"
          aria-label={`Add ${product.name} to cart`}
          title={isOutOfStock ? "Out of stock" : "Add to cart"}
        >
          <TbShoppingBagPlus size={20} />
        </button>

        {discount && (
          <small
            className="fw-light position-absolute top-0 start-0 mt-2 ms-2 badge text-white product-badge px-2"
            style={{ backgroundColor: "orangered" }}
          >
            -{discount}% OFF
          </small>
        )}
      </div>

      <div className="pt-2 pb-1 px-1">
        <Link to={productPath} className="text-decoration-none">
          <h3 className="product-name mb-1 text-truncate">{product.name}</h3>
        </Link>

        <div className="d-flex align-items-center gap-2 flex-wrap">
          <span className="product-card-price">
            Rs. {Number(product.price || 0).toLocaleString("en-PK")}
          </span>
          {product.originalPrice && (
            <span className="product-original-price text-decoration-line-through">
              Rs. {Number(product.originalPrice).toLocaleString("en-PK")}
            </span>
          )}
        </div>

        {product.stock !== undefined && (
          <div className="mt-1" style={{ fontSize: "11px" }}>
            {isOutOfStock ? (
              <span className="text-danger fw-medium">Out of Stock</span>
            ) : stock <= 5 ? (
              <span className="text-warning fw-medium">Only {stock} left</span>
            ) : (
              <span className="text-success fw-medium">In Stock ({stock})</span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
