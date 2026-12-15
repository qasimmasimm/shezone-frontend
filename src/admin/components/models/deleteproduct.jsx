import { useContext, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { ProductsContext } from "../../../context/ProductContext";

export default function DeleteProduct({ product }) {
  const { setProducts, refreshProducts, API_URL } = useContext(ProductsContext);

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
        `${API_URL}/api/v1/product/delete/${product._id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Failed to delete product.");
      }
      if (setProducts) {
        setProducts((prev) => prev.filter((item) => item._id !== product._id));
      }
      if (refreshProducts) {
        await refreshProducts();
      }
      setShow(false);
    } catch (err) {
      console.error("Delete product error:", err);
      setError(err.message || "Something went wrong while deleting product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className=" text-danger"
        onClick={() => setShow(true)}
        title="Delete Product"
        aria-label="Delete Product"
      >
        Trash Icon
      </button>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        size="sm"
        dialogClassName=""
      >
        <Modal.Body className="p-4 text-center">
          <div className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3">
            Exclamation Mark
          </div>

          <h5 className="fw-semibold mb-2">Delete Product?</h5>

          <p
            className="text-muted small mb-3"
            style={{ fontSize: "11.5px", lineHeight: "1.5" }}
          >
            Are you sure you want to remove{" "}
            <strong className="text-dark">{product?.name}</strong>? This
            operation cannot be undone.
          </p>
          {error && (
            <div className="bg-danger text-start py-2 px-3 mb-3">{error}</div>
          )}
          <div className="d-flex gap-2 justify-content-center">
            <Button
              type="button"
              className="btn btn-secondary"
              onClick={handleClose}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="btn btn-danger"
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
