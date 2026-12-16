
import { useContext, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { FiTrash2, FiAlertTriangle } from "react-icons/fi";

import { ProductsContext } from "../../../context/ProductContext";

export default function DeleteProduct({ product }) {
  const { setProducts, refreshProducts, API_URL } =
    useContext(ProductsContext);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleClose = () => {
    if (!loading) {
      setShow(false);
      setError("");
    }
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_URL.replace(/\/+$/, "")}/api/v1/product/delete/${product._id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete product.");
      }

      if (setProducts) {
        setProducts((prev) =>
          prev.filter((item) => item._id !== product._id)
        );
      }

      if (refreshProducts) {
        await refreshProducts();
      }

      setShow(false);
    } catch (err) {
      console.error("Delete product error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Delete Button */}
      <button
        type="button"
        className="btn btn-light border-0 p-2 text-danger"
        onClick={() => {
          setError("");
          setShow(true);
        }}
        title="Delete Product"
        aria-label="Delete Product"
      >
        <FiTrash2 size={16} />
      </button>

      {/* Confirmation Modal */}
      <Modal
        show={show}
        onHide={handleClose}
        centered
        size="sm"
        backdrop="static"
      >
        <Modal.Body className="p-4">
          <div className="d-flex align-items-center gap-2 mb-3">
            <FiAlertTriangle size={19} className="text-danger" />
            <h6 className="fw-semibold mb-0">
              Delete Product?
            </h6>
          </div>
          <p className="text-secondary small mb-3">
            Are you sure you want to delete{" "}
            <strong className="text-dark">{product?.name}</strong>?
            This action cannot be undone.
          </p>
          {error && (
            <div className="alert alert-danger small py-2">
              {error}
            </div>
          )}
          <div className="d-flex justify-content-end gap-2">
            <Button
              type="button"
              variant="light"
              className="border"
              size="sm"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="danger"
              size="sm"
              onClick={handleDelete}
              disabled={loading}
            >
              {loading ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}
