import { useContext, useState } from "react";
import { Button } from "react-bootstrap";
import { BannerContext } from "../../context/bannerContext";

const API_URL = import.meta.env.VITE_API_URL;

const bannerLinks = [
  "/shop",
  "/shop/casual-pret",
  "/shop/formal-wear",
  "/shop/luxury-pret",
  "/shop/printed-collection",
  "/shop/embroidered-collection",
  "/shop/2-piece-suits",
  "/shop/3-piece-suits",
  "/shop/unstitched",
  "/shop/best-sellers",
  "/shop/new-arrivals",
  "/shop/maxis-gowns",
  "/shop/kurtas",
  "/shop/sale",
];

export default function AdminBanners() {
  const { banners, setBanners, loading: bannersLoading } =
    useContext(BannerContext);

  const [desktopImage, setDesktopImage] = useState(null);
  const [mobileImage, setMobileImage] = useState(null);

  const [formData, setFormData] = useState({
    link: "/shop",
    alt: "Fashion Collection",
  });

  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

  const getImageSrc = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${API_URL}/${image.replace(/^\/+/, "")}`;
  };

  // Handle form inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const clearForm = () => {
    setFormData({
      link: "/shop",
      alt: "Fashion Collection",
    });

    setDesktopImage(null);
    setMobileImage(null);
    setEditingId(null);
    setError("");
    setSuccess("");
  };

  const handleEdit = (banner) => {
    setEditingId(banner._id);

    setFormData({
      link: banner.link || "/shop",
      alt: banner.alt || "Fashion Collection",
    });

    setDesktopImage(null);
    setMobileImage(null);
    setError("");
    setSuccess("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Create or update banner
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!editingId && (!desktopImage || !mobileImage)) {
      setError("Please select both desktop and mobile images.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();

      data.append("link", formData.link);
      data.append("alt", formData.alt.trim());

      if (desktopImage) {
        data.append("desktopImage", desktopImage);
      }

      if (mobileImage) {
        data.append("mobileImage", mobileImage);
      }

      const endpoint = editingId
        ? `${API_URL}/api/v1/banners/${editingId}`
        : `${API_URL}/api/v1/banners/create`;

      const response = await fetch(endpoint, {
        method: editingId ? "PUT" : "POST",
        credentials: "include",
        headers: getHeaders(),
        body: data,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to save banner.");
      }

      // Update context with the saved banner
      if (result.banner) {
        setBanners((prev) =>
          editingId
            ? prev.map((item) =>
                item._id === editingId ? result.banner : item
              )
            : [result.banner, ...prev]
        );
      }

      setSuccess(
        result.message ||
          (editingId
            ? "Banner updated successfully."
            : "Banner created successfully.")
      );

      clearForm();
    } catch (err) {
      console.error("Banner save error:", err);
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // Delete banner
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this banner?"
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await fetch(
        `${API_URL}/api/v1/banners/${id}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: getHeaders(),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete banner.");
      }

      setBanners((prev) => prev.filter((item) => item._id !== id));

      if (editingId === id) {
        clearForm();
      }

      setSuccess(result.message || "Banner deleted successfully.");
    } catch (err) {
      console.error("Banner delete error:", err);
      setError(err.message || "Unable to delete banner.");
    } finally {
      setLoading(false);
    }
  };

 
return (
  <div className="container-fluid px-0 py-2">
    <div className="mb-4">
      <span className="text-secondary small">Store Settings</span>
      <h1 className="fs-4 fw-semibold mb-1">Manage Banners</h1>
      <p className="text-secondary small mb-0">
        Add and update desktop and mobile storefront banners.
      </p>
    </div>

    {error && (
      <div className="alert alert-danger py-2 small">{error}</div>
    )}

    {success && (
      <div className="alert alert-success py-2 small">{success}</div>
    )}

    <div className="card border rounded-3 shadow-none mb-4">
      <div className="card-body p-3 p-md-4">
        <h2 className="fs-6 fw-semibold mb-3">
          {editingId ? "Edit Banner" : "Add New Banner"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-medium">
                Desktop Banner Image
              </label>
              <input
                type="file"
                className="form-control"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) =>
                  setDesktopImage(e.target.files[0] || null)
                }
                required={!editingId}
              />
              {editingId && (
                <small className="text-secondary">
                  Leave empty to keep the current image.
                </small>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">
                Mobile Banner Image
              </label>
              <input
                type="file"
                className="form-control"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) =>
                  setMobileImage(e.target.files[0] || null)
                }
                required={!editingId}
              />
              {editingId && (
                <small className="text-secondary">
                  Leave empty to keep the current image.
                </small>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">
                Banner Link
              </label>
              <select
                name="link"
                className="form-select"
                value={formData.link}
                onChange={handleChange}
                required
              >
                {bannerLinks.map((link) => (
                  <option key={link} value={link}>
                    {link}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label small fw-medium">
                Alt Text
              </label>
              <input
                type="text"
                name="alt"
                className="form-control"
                value={formData.alt}
                onChange={handleChange}
                placeholder="Fashion Collection"
              />
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            {editingId && (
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
                : editingId
                  ? "Update Banner"
                  : "Add Banner"}
            </Button>
          </div>
        </form>
      </div>
    </div>

    <div className="card border rounded-3 shadow-none">
      <div className="card-body p-3 p-md-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
          <h2 className="fs-6 fw-semibold mb-0">Existing Banners</h2>
          <span className="small text-secondary">
            {banners.length} Banners
          </span>
        </div>

        {bannersLoading ? (
          <p className="small text-secondary mb-0">Loading banners...</p>
        ) : banners.length === 0 ? (
          <p className="small text-secondary mb-0">
            No banners available.
          </p>
        ) : (
          <div className="row g-3">
            {banners.map((banner) => (
              <div className="col-12 col-lg-6" key={banner._id}>
                <div className="border rounded-3 p-3 h-100">
                  <h3 className="fs-6 fw-semibold mb-3">
                    {banner.alt || "Untitled Banner"}
                  </h3>

                  <div className="row g-2">
                    <div className="col-8">
                      <small className="text-secondary d-block mb-2">
                        Desktop
                      </small>
                      <img
                        src={getImageSrc(banner.desktopImage)}
                        alt={banner.alt}
                        className="img-fluid rounded-2 w-100"
                        style={{
                          aspectRatio: "16 / 6",
                          objectFit: "cover",
                        }}
                      />
                    </div>

                    <div className="col-4">
                      <small className="text-secondary d-block mb-2">
                        Mobile
                      </small>
                      <img
                        src={getImageSrc(banner.mobileImage)}
                        alt={banner.alt}
                        className="img-fluid rounded-2 w-100"
                        style={{
                          aspectRatio: "3 / 5",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  </div>

                  <p className="small text-secondary mt-3 mb-3">
                    Link: {banner.link}
                  </p>

                  <div className="d-flex gap-2">
                    <Button
                      size="sm"
                      variant="outline-dark"
                      onClick={() => handleEdit(banner)}
                      disabled={loading}
                    >
                      Edit
                    </Button>

                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => handleDelete(banner._id)}
                      disabled={loading}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
);

}
