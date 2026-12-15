import { useContext, useState, useEffect,useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ProductsContext } from "../../context/ProductContext";
import { CategoryContext } from "../../context/categoriesContext";

export default function AddProducts() {
 
const { API_URL, refreshProducts } = useContext(ProductsContext);
const { category = [] } = useContext(CategoryContext);

const [images, setImages] = useState([]);
const [previews, setPreviews] = useState([]);
const [selectedSizes, setSelectedSizes] = useState(["S"]);
const [serverError, setServerError] = useState("");
const [successMessage, setSuccessMessage] = useState("");
const [loading, setLoading] = useState(false);

const previewsRef = useRef([]);

const {
  control,
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm({
  defaultValues: {
    name: "",
    price: "",
    Category: "",
    description: "",
    discountPercentage: 0,
    stock: 1,
  },
});

const watchPrice = useWatch({ control, name: "price" });
const watchDiscount = useWatch({ control, name: "discountPercentage" });

const price = Number(watchPrice) || 0;
const discount = Number(watchDiscount) || 0;

const finalPricePreview =
  price > 0 ? Math.round(price * (1 - discount / 100)) : 0;

const allowedSizes = ["S", "M", "L", "XL"];

useEffect(() => {
  previewsRef.current = previews;
}, [previews]);

useEffect(() => {
  return () => {
    previewsRef.current.forEach(URL.revokeObjectURL);
  };
}, []);

const handleImages = (e) => {
  const files = Array.from(e.target.files || []);
  e.target.value = "";

  if (!files.length) return;

  setServerError("");
  setSuccessMessage("");

  if (images.length + files.length > 6) {
    setServerError("You can upload a maximum of 6 images.");
    return;
  }

  const validTypes = ["image/jpeg", "image/png", "image/webp"];

  const invalidFile = files.some(
    (file) => !validTypes.includes(file.type) || file.size > 2 * 1024 * 1024
  );

  if (invalidFile) {
    setServerError("Only JPG, PNG and WEBP images up to 2 MB are supported.");
    return;
  }

  setImages((prev) => [...prev, ...files]);

  setPreviews((prev) => [
    ...prev,
    ...files.map((file) => URL.createObjectURL(file)),
  ]);
};

const removeImage = (index) => {
  URL.revokeObjectURL(previews[index]);

  setImages((prev) => prev.filter((_, i) => i !== index));
  setPreviews((prev) => prev.filter((_, i) => i !== index));
};

const toggleSize = (size) => {
  setSelectedSizes((prev) =>
    prev.includes(size)
      ? prev.filter((item) => item !== size)
      : [...prev, size]
  );

  setServerError("");
};

const clearForm = () => {
  previews.forEach(URL.revokeObjectURL);

  reset();
  setImages([]);
  setPreviews([]);
  setSelectedSizes(["S"]);
  setServerError("");
  setSuccessMessage("");
};

const onSubmit = async (data) => {
  setServerError("");
  setSuccessMessage("");

  if (!selectedSizes.length) {
    setServerError("Please select at least one available size.");
    return;
  }

  if (!images.length) {
    setServerError("Please upload at least one product image.");
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("name", data.name.trim());
    formData.append("price", data.price);
    formData.append("description", data.description.trim());
    formData.append("Category", data.Category);
    formData.append("discountPercentage", data.discountPercentage ?? 0);
    formData.append("stock", data.stock ?? 1);
    formData.append("sizes", JSON.stringify(selectedSizes));

    images.forEach((image) => formData.append("imgs", image));

    const endpoint = `${API_URL}/api/v1/product/create`;
    const token = localStorage.getItem("token");

    const response = await fetch(endpoint, {
      method: "POST",
      credentials: "include",
      headers: token
        ? { Authorization: `Bearer ${token}` }
        : {},
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to create product.");
    }

    clearForm();

    await refreshProducts();

    setSuccessMessage(result.message || "Product created successfully.");
  } catch (error) {
    console.error("Create product error:", error);
    setServerError(error.message || "Something went wrong.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="container-fluid p-3">
      {serverError && (
        <div
          className="alert alert-danger d-flex align-items-center gap-2"
          role="alert"
        >
          <span>{serverError}</span>
        </div>
      )}
      {successMessage && (
        <div
          className="alert alert-success d-flex align-items-center gap-2"
          role="status"
        >
          <span>{successMessage}</span>
        </div>
      )}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="row g-3">
          <div className="col-12 col-lg-7">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-3 p-md-4">
                <h5 className="mb-3">Product Details</h5>
                <div className="mb-3">
                  <label className="form-label">
                    Product Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Enter product name"
                    {...register("name", {
                      required: "Product name is required",
                      minLength: {
                        value: 3,
                        message: "Title must be at least 3 characters",
                      },
                      maxLength: {
                        value: 100,
                        message: "Title cannot exceed 100 characters",
                      },
                    })}
                  />
                  {errors.name && (
                    <div className="invalid-feedback">
                      {errors.name.message}
                    </div>
                  )}
                </div>
                <div className="row g-3 mb-3">
                  <div className="col-12 col-sm-6">
                    <label className="form-label">Price (PKR) *</label>
                    <input
                      type="number"
                      min="1"
                      step="any"
                      className={`form-control ${errors.price ? "is-invalid" : ""}`}
                      placeholder="Enter price"
                      {...register("price", {
                        required: "Price is required",
                        valueAsNumber: true,
                        min: {
                          value: 1,
                          message: "Price must be greater than 0",
                        },
                        validate: (v) =>
                          Number.isFinite(v) || "Enter a valid price",
                      })}
                    />
                    {errors.price && (
                      <div className="invalid-feedback">
                        {errors.price.message}
                      </div>
                    )}
                  </div>
                  {/* discount */}
                  <div className="col-12 col-sm-6">
                    <label className="form-label">Discount (%)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      className={`form-control ${errors.discountPercentage ? "is-invalid" : ""}`}
                      {...register("discountPercentage", {
                        valueAsNumber: true,
                        min: {
                          value: 0,
                          message: "Discount cannot be negative",
                        },
                        max: {
                          value: 100,
                          message: "Discount cannot exceed 100%",
                        },
                        validate: (v) =>
                          Number.isFinite(v) || "Enter a valid percentage",
                      })}
                    />
                    {errors.discountPercentage && (
                      <div className="invalid-feedback">
                        {errors.discountPercentage.message}
                      </div>
                    )}
                  </div>

                  {/* stock */}
                  <div className="col-12 col-sm-12">
                    <label className="form-label">Stock</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="0"
                      className={`form-control ${errors.stock ? "is-invalid" : ""}`}
                      {...register("stock", {
                        valueAsNumber: true,
                        min: {
                          value: 0,
                          message: "stock cannot be negative",
                        },
                        validate: (v) =>
                          Number.isFinite(v) || "Enter a valid number",
                      })}
                    />
                    {errors.stock && (
                      <div className="invalid-feedback">
                        {errors.stock.message}
                      </div>
                    )}
                  </div>
                </div>

                {finalPricePreview > 0 && (
                  <div className="bg-light border rounded p-3 mb-3 d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <span className="text-muted">
                      Calculated Customer Price:
                    </span>
                    <span className="fw-semibold">
                      PKR {Number(finalPricePreview).toLocaleString("en-PK")}
                      {Number(watchDiscount) > 0 && (
                        <span className="badge text-bg-success ms-2">
                          {watchDiscount}% OFF
                        </span>
                      )}
                    </span>
                  </div>
                )}
                {/* category */}
                <div className="mb-3">
                  <label className="form-label">Category Collection *</label>
                  <select
                    className={`form-select ${errors.Category ? "is-invalid" : ""}`}
                    {...register("Category", {
                      required: "Please assign a category",
                    })}
                  >
                    <option value="">Select collection...</option>
                    {category?.map((item) => (
                      <option key={item._id} value={item._id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                  {errors.Category && (
                    <div className="invalid-feedback">
                      {errors.Category.message}
                    </div>
                  )}
                </div>
                {/* sizes */}
                <div className="mb-3">
                  <label className="form-label">Available Sizes *</label>
                  <div className="d-flex flex-wrap gap-2">
                    {allowedSizes.map((size) => {
                      const active = selectedSizes.includes(size);

                      return (
                        <button
                          type="button"
                          key={size}
                          className={`btn btn-sm ${active ? "btn-dark" : "btn-outline-secondary"}`}
                          onClick={() => toggleSize(size)}
                          aria-pressed={active}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                  <small className="text-muted d-block mt-2">
                    Click size buttons to toggle availability.
                  </small>
                </div>
                {/* desc */}
                <div>
                  <label className="form-label">Product Description *</label>
                  <textarea
                    rows={4}
                    placeholder="Fabric details, embellishments, cut, and care instructions..."
                    className={`form-control ${errors.description ? "is-invalid" : ""}`}
                    {...register("description", {
                      required: "Description is required",
                      minLength: {
                        value: 10,
                        message: "Description must be at least 10 characters",
                      },
                      maxLength: {
                        value: 2000,
                        message: "Description cannot exceed 2000 characters",
                      },
                    })}
                  />
                  {errors.description && (
                    <div className="invalid-feedback">
                      {errors.description.message}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-5">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-3 p-md-4">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">Media & Photography</h5>
                  <span className="badge text-bg-light border">
                    {images.length} / 6 Images
                  </span>
                </div>
                <p className="text-muted small">
                  Upload clear product images. First image serves as the
                  storefront cover.
                </p>
                <label className="border border-2 border-dashed rounded p-4 text-center d-block">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleImages}
                    hidden
                  />
                  <span className="fw-semibold d-block">
                    Click to upload media
                  </span>
                  <small className="text-muted">
                    JPG, PNG, WEBP (Max 2 MB each, up to 6 total)
                  </small>
                </label>
                {previews.length > 0 && (
                  <div className="row g-2 mt-2">
                    {previews.map((src, index) => (
                      <div className="col-4" key={src}>
                        <div className="border rounded p-1 position-relative">
                          <img
                            src={src}
                            alt={`Preview ${index + 1}`}
                            className="img-fluid rounded w-100"
                          />
                          <button
                            type="button"
                            className="btn btn-sm btn-danger position-absolute top-0 end-0 m-1"
                            onClick={() => removeImage(index)}
                            title="Remove image"
                          ></button>
                          {index === 0 && (
                            <span className="badge text-bg-dark mt-1">
                              COVER
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={clearForm}
              disabled={loading}
            >
              Clear Form
            </button>

            <button
              type="submit"
              className="btn btn-dark px-4"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  Publishing...
                </>
              ) : (
                "Publish Product"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
