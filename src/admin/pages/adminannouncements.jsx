import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { AnnouncementContext } from "../../context/announcemnetbar.context";

const API_URL = import.meta.env.VITE_API_URL;

export default function AdminAnnouncement() {
  const { Announcement, setAnnouncement } = useContext(AnnouncementContext);

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const announcement = Announcement?.[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      text: "",
      link: "/",
    },
  });

  const getHeaders = () => {
    const token = localStorage.getItem("token");

    return token
      ? {
          Authorization: token.startsWith("Bearer ")
            ? token
            : `Bearer ${token}`,
        }
      : {};
  };

  // Edit announcement
  const handleEdit = () => {
    reset({
      text: announcement.text,
      link: announcement.link,
    });

    setEditing(true);
    setError("");
    setSuccess("");
  };

  // Clear form
  const clearForm = () => {
    reset({
      text: "",
      link: "/",
    });

    setEditing(false);
    setError("");
  };

  // Create or update announcement
  const onSubmit = async (formData) => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        editing
          ? `${API_URL}/api/v1/announcementbar/${announcement._id}`
          : `${API_URL}/api/v1/announcementbar/create`,
        {
          method: editing ? "PUT" : "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...getHeaders(),
          },
          body: JSON.stringify({
            text: formData.text.trim(),
            link: formData.link,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save announcement");
      }

      // Your backend returns announcementBar
      const savedAnnouncement = result.announcementBar;

      if (savedAnnouncement) {
        setAnnouncement(
          editing
            ? Announcement.map((item) =>
                item._id === savedAnnouncement._id ? savedAnnouncement : item,
              )
            : [savedAnnouncement],
        );
      }

      setSuccess(
        result.message ||
          (editing
            ? "Announcement updated successfully"
            : "Announcement created successfully"),
      );

      clearForm();
    } catch (err) {
      console.error("Announcement error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Delete announcement
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to remove this announcement?",
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/v1/announcementbar/${announcement._id}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: getHeaders(),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete announcement");
      }

      setAnnouncement([]);
      clearForm();

      setSuccess(result.message || "Announcement deleted successfully");
    } catch (err) {
      console.error("Announcement delete error:", err);
      setError(err.message || "Unable to delete announcement");
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="container-fluid px-0 py-2">
    <div className="mb-4">
      <span className="text-secondary small">Store Settings</span>
      <h1 className="fs-4 fw-semibold mb-1">Announcement Bar</h1>
      <p className="text-secondary small mb-0">
        Manage the announcement displayed on your storefront.
      </p>
    </div>

    {error && (
      <div className="alert alert-danger py-2 small">{error}</div>
    )}

    {success && (
      <div className="alert alert-success py-2 small">{success}</div>
    )}

    {announcement && (
      <div className="card border rounded-3 shadow-none mb-3">
        <div className="card-body p-3 p-md-4">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <h2 className="fs-6 fw-semibold mb-0">Current Announcement</h2>
            <span className="badge bg-light text-secondary border fw-normal">
              Active
            </span>
          </div>

          <p className="mb-2">{announcement.text}</p>

          <p className="small text-secondary mb-3">
            Link: {announcement.link}
          </p>

          <div className="d-flex gap-2">
            <Button
              size="sm"
              variant="outline-dark"
              onClick={handleEdit}
              disabled={loading}
            >
              Edit
            </Button>

            <Button
              size="sm"
              variant="outline-danger"
              onClick={handleDelete}
              disabled={loading}
            >
              Remove
            </Button>
          </div>
        </div>
      </div>
    )}

    {(!announcement || editing) && (
      <div className="card border rounded-3 shadow-none">
        <div className="card-body p-3 p-md-4">
          <h2 className="fs-6 fw-semibold mb-3">
            {editing ? "Edit Announcement" : "Add Announcement"}
          </h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-3">
              <label className="form-label small fw-medium">
                Announcement Text
              </label>

              <textarea
                className="form-control"
                rows="3"
                placeholder="Enter announcement text"
                {...register("text", {
                  required: "Announcement text is required",
                  validate: (value) =>
                    value.trim().length > 0 ||
                    "Announcement cannot be empty",
                })}
              />

              {errors.text && (
                <small className="text-danger">{errors.text.message}</small>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label small fw-medium">
                Announcement Link
              </label>

              <select
                className="form-select"
                {...register("link", {
                  required: "Please select a link",
                })}
              >
                <option value="/shop">Shop</option>
                <option value="/shop/casual-pret">Casual Pret</option>
                <option value="/shop/formal-wear">Formal Wear</option>
                <option value="/shop/luxury-pret">Luxury Pret</option>
                <option value="/shop/printed-collection">Printed Collection</option>
                <option value="/shop/embroidered-collection">Embroidered Collection</option>
                <option value="/shop/2-piece-suits">2 Piece Suits</option>
                <option value="/shop/3-piece-suits">3 Piece Suits</option>
                <option value="/shop/unstitched">Unstitched</option>
                <option value="/shop/best-sellers">Best Sellers</option>
                <option value="/shop/new-arrivals">New Arrivals</option>
                <option value="/shop/maxis-gowns">Maxis & Gowns</option>
                <option value="/shop/kurtas">Kurtas</option>
                <option value="/shop/sale">Sale</option>
              </select>

              {errors.link && (
                <small className="text-danger">{errors.link.message}</small>
              )}
            </div>

            <div className="d-flex justify-content-end gap-2">
              {editing && (
                <Button
                  type="button"
                  size="sm"
                  variant="light"
                  className="border"
                  onClick={clearForm}
                  disabled={loading}
                >
                  Cancel
                </Button>
              )}

              <Button
                type="submit"
                size="sm"
                variant="dark"
                disabled={loading}
              >
                {loading
                  ? "Saving..."
                  : editing
                    ? "Update Announcement"
                    : "Publish Announcement"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    )}
  </div>
);

}
