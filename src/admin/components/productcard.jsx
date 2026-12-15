import { useContext } from "react";
import { ProductsContext } from "../../context/ProductContext";
import DeleteProduct from "../components/models/deleteproduct";
import EditProducts from "../components/models/editproduct";

export default function AdminProduct({ limit }) {
  const { products, API_URL } = useContext(ProductsContext);
  const recent = [...(products || [])]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const displayedProducts = limit
    ? recent.slice(0, limit)
    : recent;

  return (
    <div className="d-flex flex-column bg-white p-3 rounded-3">
      {displayedProducts.map((product) => (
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
            <span className="text-secondary small">Rs. {product.price}</span>
            <span className="text-secondary small">
              Sizes: {product.sizes?.join(", ")}
            </span>
          </div>
          <DeleteProduct product={product} />
          <EditProducts product={product} />
        </div>
      ))}
    </div>
  );
}
