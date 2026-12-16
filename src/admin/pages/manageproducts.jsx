import { Link } from "react-router-dom";
import AdminProduct from "../components/productcard";

export default function ManageProducts() {
  return (
    <div className="container-fluid px-0 py-2">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <span className="text-secondary small">Catalog Inventory</span>
          <h1 className="fs-4 fw-semibold mb-1">Manage Products</h1>
          <p className="text-secondary small mb-0">
            Search, update pricing, sizes and manage your products.
          </p>
        </div>

        <Link
          to="/admin/add-products"
          className="btn btn-dark btn-sm px-3 py-2 text-decoration-none"
        >
          Add New Product
        </Link>
      </div>

      <AdminProduct />
    </div>
  );
}
