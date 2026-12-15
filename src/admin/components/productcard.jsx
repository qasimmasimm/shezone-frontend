import { useContext } from "react";
import { ProductsContext } from "../../context/ProductContext";

export default function AdminProduct() {
  const { products, API_URL } = useContext(ProductsContext);
  const recent = [...(products || [])]
    .sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    )
    .slice(0, 6);
  return (
    <div className="d-flex flex-column bg-white p-3 rounded-3">
      {recent.map((product) => (
        <div
          key={product._id}
          className="d-flex align-items-center gap-3 border-bottom pb-2"
        >
          <img
            src={`${API_URL}/${product.images?.[0]}`}
            alt={product.name}
            style={{
              width: "45px",
              height: "auto",
              objectFit: "cover",
            }}
          />
          <div className="d-flex flex-column flex-grow-1">
            <span className="fw-semibold">{product.name}</span>
            <span className="text-secondary small">
              Rs. {product.price}
            </span>
            <span className="text-secondary small">
              Sizes: {product.sizes?.join(", ")}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}