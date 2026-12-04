import { useParams, Link } from "react-router-dom";
import { useContext } from "react";
import { ProductsContext } from "../context/ProductContext";
import ProductDetails from "../components/ProductDetails";
import BrandLoader from "../components/BrandLoader";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { products, API_URL, loading } = useContext(ProductsContext);

  if (loading) {
    return <BrandLoader fullHeight label="Loading product..." />;
  }

  const product = products.find(
    (item) => String(item._id || item.id) === String(id),
  );

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <h1 className="mb-3">Product Not Found</h1>
        <Link to="/shop" className="btn btn-dark rounded-0 px-4 py-2">
          Back to Shop
        </Link>
      </div>
    );
  }

  return <ProductDetails product={product} API_URL={API_URL} />;
}