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
        }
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
                item._id === savedAnnouncement._id
                  ? savedAnnouncement
                  : item
              )
            : [savedAnnouncement]
        );
      }

      setSuccess(
        result.message ||
          (editing
            ? "Announcement updated successfully"
            : "Announcement created successfully")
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
      "Are you sure you want to remove this announcement?"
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
        }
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
    <div className="container-fluid py-3">
      <h3 className="mb-4">Manage Announcement</h3>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {/* Current Announcement */}
      <div className="card mb-4">
        <div className="card-header bg-white">
          <h5 className="mb-0">Current Announcement</h5>
        </div>

        <div className="card-body">
          {announcement ? (
            <>
              <p className="mb-2">{announcement.text}</p>

              <p className="text-muted">
                Link: {announcement.link}
              </p>

              <div className="d-flex gap-2">
                <Button
                  variant="outline-dark"
                  onClick={handleEdit}
                  disabled={loading}
                >
                  Edit
                </Button>

                <Button
                  variant="outline-danger"
                  onClick={handleDelete}
                  disabled={loading}
                >
                  Remove
                </Button>
              </div>
            </>
          ) : (
            <p className="text-muted mb-0">
              No announcement is currently active.
            </p>
          )}
        </div>
      </div>

      {/* Add / Edit Form */}
      {(!announcement || editing) && (
        <div className="card">
          <div className="card-header bg-white">
            <h5 className="mb-0">
              {editing ? "Edit Announcement" : "Add Announcement"}
            </h5>
          </div>

          <div className="card-body">
            <form onSubmit={handleSubmit(onSubmit)}>
              {/* Announcement Text */}
              <div className="mb-3">
                <label className="form-label">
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
                  <small className="text-danger">
                    {errors.text.message}
                  </small>
                )}
              </div>

             <div className="mb-3">
  <label className="form-label">Announcement Link</label>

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

              {/* Buttons */}
              <div className="d-flex justify-content-end gap-2">
                {editing && (
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={clearForm}
                    disabled={loading}
                  >
                    Cancel
                  </Button>
                )}

                <Button
                  type="submit"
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
