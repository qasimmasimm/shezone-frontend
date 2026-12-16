
import { useContext, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { FiEdit2 } from "react-icons/fi";

import { ProductsContext } from "../../../context/ProductContext";
import { CategoryContext } from "../../../context/categoriesContext";

export default function EditProducts({ product }) {
  const { refreshProducts, API_URL } = useContext(ProductsContext);
  const { category = [] } = useContext(CategoryContext);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const allowedSizes = ["S", "M", "L", "XL"];

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    sizes: [],
    Category: "",
    discountPercentage: 0,
    stock: 0,
  });

  const getCategoryId = (value) =>
    typeof value === "object" && value !== null
      ? value._id
      : value || "";

  const handleShow = () => {
    setFormData({
      name: product?.name || "",
      price: product?.price ?? "",
      description: product?.description || "",
      sizes: Array.isArray(product?.sizes) ? product.sizes : [],
      Category: getCategoryId(product?.Category || product?.category),
      discountPercentage: product?.discountPercentage ?? 0,
      stock: product?.stock ?? 0,
    });

    setError("");
    setSuccess("");
    setShow(true);
  };

  const handleClose = () => {
    if (!loading) setShow(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleSize = (size) => {
    setFormData((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((item) => item !== size)
        : [...prev.sizes, size],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const price = Number(formData.price);
    const discount = Number(formData.discountPercentage);
    const stock = Number(formData.stock);

    if (formData.name.trim().length < 3) {
      setError("Product name must be at least 3 characters.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid price greater than 0.");
      return;
    }

    if (formData.description.trim().length < 10) {
      setError("Description must be at least 10 characters.");
      return;
    }

    if (formData.sizes.length === 0) {
      setError("Please select at least one size.");
      return;
    }

    if (!formData.Category) {
      setError("Please select a category.");
      return;
    }

    if (!Number.isFinite(discount) || discount < 0 || discount > 100) {
      setError("Discount must be between 0 and 100.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a whole number and cannot be negative.");
      return;
    }

    try {
      setLoading(true);

      const apiBase = import.meta.env.VITE_API_URL.replace(/\/+$/, "");
      const apiRoot = apiBase.endsWith("/api/v1")
        ? apiBase
        : `${apiBase}/api/v1`;

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${apiRoot}/product/edit/${product._id}`,
        {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...(token
              ? {
                  Authorization: token.startsWith("Bearer ")
                    ? token
                    : `Bearer ${token}`,
                }
              : {}),
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            price,
            description: formData.description.trim(),
            sizes: formData.sizes,
            Category: formData.Category,
            discountPercentage: discount,
            stock,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update product.");
      }

      setSuccess(result.message || "Product updated successfully.");

      if (refreshProducts) {
        await refreshProducts();
      }
    } catch (err) {
      console.error("Edit product error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const images = Array.isArray(product?.images) ? product.images : [];

  const getImageUrl = (img) =>
    `${API_URL?.replace(/\/+$/, "")}/${img?.replace(/^\/+/, "")}`;

  return (
    <>
      {/* Edit Button */}
      <button
        type="button"
        onClick={handleShow}
        className="btn btn-light border-0 p-2 text-secondary"
        title="Edit Product"
        aria-label="Edit Product"
      >
        <FiEdit2 size={16} />
      </button>

      <Modal show={show} onHide={handleClose} centered size="lg">
        <form onSubmit={handleSubmit}>

          <Modal.Header closeButton={!loading} className="py-3 px-4">
            <div>
              <Modal.Title className="fs-5 fw-semibold">
                Edit Product
              </Modal.Title>
              <small className="text-secondary">
                Update your product information.
              </small>
            </div>
          </Modal.Header>

          <Modal.Body className="px-4 py-4">

            {error && (
              <div className="alert alert-danger py-2 small">
                {error}
              </div>
            )}

            {success && (
              <div className="alert alert-success py-2 small">
                {success}
              </div>
            )}

            <div className="row g-3">

              <div className="col-md-8">
                <label className="form-label small fw-medium">
                  Product Name
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label small fw-medium">
                  Category
                </label>
                <select
                  name="Category"
                  className="form-select"
                  value={formData.Category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  {category.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-md-4">
                <label className="form-label small fw-medium">
                  Price (PKR)
                </label>
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  value={formData.price}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label small fw-medium">
                  Discount (%)
                </label>
                <input
                  type="number"
                  name="discountPercentage"
                  className="form-control"
                  value={formData.discountPercentage}
                  onChange={handleChange}
                  min="0"
                  max="100"
                  required
                />
              </div>

              <div className="col-md-4">
                <label className="form-label small fw-medium">
                  Stock Quantity
                </label>
                <input
                  type="number"
                  name="stock"
                  className="form-control"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  step="1"
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label small fw-medium d-block">
                  Available Sizes
                </label>

                <div className="d-flex gap-3 flex-wrap">
                  {allowedSizes.map((size) => (
                    <label
                      key={size}
                      className="d-flex align-items-center gap-2 small"
                    >
                      <input
                        type="checkbox"
                        className="form-check-input mt-0"
                        checked={formData.sizes.includes(size)}
                        onChange={() => toggleSize(size)}
                      />
                      {size}
                    </label>
                  ))}
                </div>
              </div>

              <div className="col-12">
                <label className="form-label small fw-medium">
                  Description
                </label>
                <textarea
                  name="description"
                  className="form-control"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>

              {images.length > 0 && (
                <div className="col-12">
                  <label className="form-label small fw-medium">
                    Current Images
                  </label>

                  <div className="d-flex flex-wrap gap-2">
                    {images.map((img, index) => (
                      <img
                        key={index}
                        src={getImageUrl(img)}
                        alt={`Product ${index + 1}`}
                        width="65"
                        height="75"
                        className="rounded-2 border"
                        style={{ objectFit: "cover" }}
                      />
                    ))}
                  </div>

                  <small className="text-secondary">
                    Images cannot be changed from this form.
                  </small>
                </div>
              )}

            </div>
          </Modal.Body>

          <Modal.Footer className="px-4 py-3">
            <Button
              type="button"
              variant="light"
              className="border"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="dark"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Changes"}
            </Button>
          </Modal.Footer>

        </form>
      </Modal>
    </>
  );
}
