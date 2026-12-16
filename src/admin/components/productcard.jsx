import { useContext } from "react";
import { ProductsContext } from "../../context/ProductContext";
import DeleteProduct from "../components/models/deleteproduct";
import EditProducts from "../components/models/editproduct";
import { FiPackage } from "react-icons/fi";
export default function AdminProduct({ limit }) {
  const { products, API_URL } = useContext(ProductsContext);
  const recent = [...(products || [])].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
  const displayedProducts = limit ? recent.slice(0, limit) : recent;
  return (
    <div className="bg-white border rounded-3 p-3 p-md-4 h-100">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h6 className="fw-semibold mb-1">Recent Products</h6>
          <small className="text-secondary">Your latest product listings</small>
        </div>
        <span className="badge bg-light text-secondary fw-normal rounded-pill px-3 py-2">
          {displayedProducts.length} Products
        </span>
      </div>
      <hr className="text-secondary opacity-25" />
      <div className="d-flex flex-column">
        {displayedProducts.map((product) => (
          <div
            key={product._id}
            className="d-flex align-items-center gap-3 py-3 border-bottom"
          >
            {product.images?.[0] ? (
              <img
                src={`${API_URL}/${(product.images[0])}`}
                alt={product.name}
                className="rounded-2 border flex-shrink-0"
                width="55"
                height="65"
                style={{ objectFit: "cover" }}
              />
            ) : (
              <div
                className="bg-light rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                style={{ width: "55px", height: "65px" }}
              >
                <FiPackage size={20} className="text-secondary" />
              </div>
            )}
            <div className="flex-grow-1 min-w-0">
              <h6 className="small fw-semibold mb-1 text-truncate">
                {product.name}
              </h6>

              <div className="small text-secondary mb-1">
                Rs. {product.price}
              </div>
              <div className="small text-secondary text-truncate">
                Sizes: {product.sizes?.join(", ") || "N/A"}
              </div>
            </div>
            <div className="d-flex align-items-center gap-2 flex-shrink-0">
              <EditProducts product={product} />
              <DeleteProduct product={product} />
            </div>
          </div>
        ))}
        {displayedProducts.length === 0 && (
          <div className="text-center py-5">
            <FiPackage size={32} className="text-secondary mb-3" />

            <h6 className="fw-semibold">No Products Yet</h6>

            <p className="text-secondary small mb-3">
              Start adding products to your store.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}