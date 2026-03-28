import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const UpdateProduct = () => {
  const { id } = useParams();

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [categories, setCategories] = useState([]);
  const [customCategory, setCustomCategory] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  const [updateProduct, setUpdateProduct] = useState({
    id: null,
    name: "",
    description: "",
    brand: "",
    price: "",
    category: "",
    stockQuantity: "",
    productAvailable: false,
  });

  /* ================= FETCH DATA ================= */

  useEffect(() => {
    fetchProduct();
    fetchCategories();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(
        `http://localhost:8080/api/product/${id}`
      );

      setUpdateProduct({
        id: res.data.id,
        name: res.data.name || "",
        description: res.data.description || "",
        brand: res.data.brand || "",
        price: res.data.price || "",
        category: res.data.category || "",
        stockQuantity: res.data.stockQuantity || "",
        productAvailable: res.data.productAvailable || false,
      });

      // ✅ USE imageUrl directly
      setPreview(res.data.imageUrl);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/products");
      const unique = [...new Set(res.data.map((p) => p.category))];
      setCategories(unique);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= HANDLERS ================= */

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdateProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;

    if (value === "other") {
      setShowCustomInput(true);
      setUpdateProduct((prev) => ({ ...prev, category: "" }));
    } else {
      setShowCustomInput(false);
      setCustomCategory("");
      setUpdateProduct((prev) => ({ ...prev, category: value }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalCategory =
      showCustomInput && customCategory
        ? customCategory
        : updateProduct.category;

    const productData = {
      id: parseInt(id),
      ...updateProduct,
      category: finalCategory,
    };

    const formData = new FormData();

    // 🔥 Only send image if changed
    if (image) {
      formData.append("imageFile", image);
    }

    formData.append(
      "product",
      new Blob([JSON.stringify(productData)], {
        type: "application/json",
      })
    );

    try {
      await axios.put(
        `http://localhost:8080/api/product/${id}`,
        formData
      );

      alert("Product updated successfully!");
    } catch (err) {
      console.error("ERROR:", err.response?.data || err.message);
      alert("Update failed");
    }
  };

  /* ================= UI ================= */

  return (
    <div className="update-product-container">
      <div className="center-container" style={{ marginTop: "13rem" }}>
        <h1>Update Product</h1>

        <form
          className="row g-3 pt-1"
          onSubmit={handleSubmit}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.preventDefault();
          }}
        >
          {/* NAME */}
          <div className="col-md-6">
            <label><h6>Name</h6></label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={updateProduct.name}
              onChange={handleChange}
            />
          </div>

          {/* BRAND */}
          <div className="col-md-6">
            <label><h6>Brand</h6></label>
            <input
              type="text"
              className="form-control"
              name="brand"
              value={updateProduct.brand}
              onChange={handleChange}
            />
          </div>

          {/* DESCRIPTION */}
          <div className="col-12">
            <label><h6>Description</h6></label>
            <input
              type="text"
              className="form-control"
              name="description"
              value={updateProduct.description}
              onChange={handleChange}
            />
          </div>

          {/* PRICE */}
          <div className="col-md-6">
            <label><h6>Price</h6></label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={updateProduct.price}
              onChange={handleChange}
            />
          </div>

          {/* CATEGORY */}
          <div className="col-md-6">
            <label><h6>Category</h6></label>

            <select
              className="form-select"
              value={showCustomInput ? "other" : updateProduct.category}
              onChange={handleCategoryChange}
            >
              <option value="">Select category</option>

              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}

              <option value="other">Other</option>
            </select>

            {showCustomInput && (
              <input
                type="text"
                className="form-control mt-2"
                placeholder="Enter new category"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
              />
            )}
          </div>

          {/* STOCK */}
          <div className="col-md-6">
            <label><h6>Stock Quantity</h6></label>
            <input
              type="number"
              className="form-control"
              name="stockQuantity"
              value={updateProduct.stockQuantity}
              onChange={handleChange}
            />
          </div>

          {/* IMAGE */}
          <div className="col-md-6">
            <label><h6>Image</h6></label>

            <div
              style={{
                border: "1px dashed #ccc",
                padding: "10px",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            >
              <img
                src={preview || "https://via.placeholder.com/150"}
                alt="preview"
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "10px",
                }}
              />
            </div>

            <input
              type="file"
              className="form-control"
              onChange={handleImageChange}
            />
          </div>

          {/* AVAILABLE */}
          <div className="col-12">
            <input
              type="checkbox"
              checked={updateProduct.productAvailable}
              onChange={(e) =>
                setUpdateProduct((prev) => ({
                  ...prev,
                  productAvailable: e.target.checked,
                }))
              }
            />
            <label style={{ marginLeft: "8px" }}>
              Product Available
            </label>
          </div>

          {/* SUBMIT */}
          <div className="col-12">
            <button className="btn btn-primary">
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateProduct;