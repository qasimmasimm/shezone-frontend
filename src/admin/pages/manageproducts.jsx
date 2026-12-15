import { Link } from "react-router-dom";
import AdminProduct from "../components/productcard";

export default function ManageProducts() {
  return (
    <div className="d-flex flex-column gap-3">
      <div className=" m-0">
        <div>
          <span className="">Catalog Inventory</span>
          <h1 className="">Manage Products</h1>
          <p className="">
            Search, filter, update details, pricing, sizes, and remove products.
          </p>
        </div>
        <Link to="/admin/add-products" className="btn btn-dark">
          <span>Add New Product</span>
        </Link>
      </div>
      <AdminProduct />
    </div>
  );
}
