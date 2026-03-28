import React, { useState, useEffect } from "react";
import axios from "axios";

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    brand: "",
    description: "",
    price: "",
    category: "",
    stockQuantity: "",
    releaseDate: "",
    productAvailable: false,
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");

  const [categories, setCategories] = useState([]);
  const [customCategory, setCustomCategory] = useState("");
  const [showCustomInput, setShowCustomInput] = useState(false);

  /* ================= FETCH CATEGORIES ================= */
  useEffect(() => {
    fetchCategories();
  }, []);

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;

    if (value === "other") {
      setShowCustomInput(true);
      setProduct({ ...product, category: "" });
    } else {
      setShowCustomInput(false);
      setCustomCategory("");
      setProduct({ ...product, category: value });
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

  const submitHandler = async (event) => {
    event.preventDefault();

    const finalCategory =
      showCustomInput && customCategory
        ? customCategory
        : product.category;

    const productData = {
      ...product,
      category: finalCategory,
    };

    const formData = new FormData();

    formData.append("imageFile", image);

    formData.append(
      "product",
      new Blob([JSON.stringify(productData)], {
        type: "application/json",
      })
    );

    try {
      const response = await axios.post(
        "http://localhost:8080/api/product",
        formData
      );

      alert("Product added successfully!");

      // reset form
      setProduct({
        name: "",
        brand: "",
        description: "",
        price: "",
        category: "",
        stockQuantity: "",
        releaseDate: "",
        productAvailable: false,
      });

      setImage(null);
      setPreview("");
      setCustomCategory("");
      setShowCustomInput(false);
    } catch (error) {
      console.error("Error:", error);
      alert("Error adding product");
    }
  };

  /* ================= UI ================= */

  return (
    <div
      className="container"
     
    >
      <div
        className="center-container"
        style={{
          maxWidth: "900px",
          margin: "auto",
        }}
      >
        <h1 className="text-center mb-4">Add Product</h1>

        <form className="row g-3" onSubmit={submitHandler}>
          {/* NAME */}
          <div className="col-md-6">
            <label><h6>Name</h6></label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={product.name}
              onChange={handleInputChange}
            />
          </div>

          {/* BRAND */}
          <div className="col-md-6">
            <label><h6>Brand</h6></label>
            <input
              type="text"
              className="form-control"
              name="brand"
              value={product.brand}
              onChange={handleInputChange}
            />
          </div>

          {/* DESCRIPTION */}
          <div className="col-12">
            <label><h6>Description</h6></label>
            <input
              type="text"
              className="form-control"
              name="description"
              value={product.description}
              onChange={handleInputChange}
            />
          </div>

          {/* PRICE */}
          <div className="col-md-6">
            <label><h6>Price</h6></label>
            <input
              type="number"
              className="form-control"
              name="price"
              value={product.price}
              onChange={handleInputChange}
            />
          </div>

          {/* CATEGORY */}
          <div className="col-md-6">
            <label><h6>Category</h6></label>

            <select
              className="form-select"
              value={showCustomInput ? "other" : product.category}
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
              value={product.stockQuantity}
              onChange={handleInputChange}
            />
          </div>

          {/* DATE */}
          <div className="col-md-6">
            <label><h6>Release Date</h6></label>
            <input
              type="date"
              className="form-control"
              name="releaseDate"
              value={product.releaseDate}
              onChange={handleInputChange}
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
              checked={product.productAvailable}
              onChange={(e) =>
                setProduct({
                  ...product,
                  productAvailable: e.target.checked,
                })
              }
            />
            <label style={{ marginLeft: "8px" }}>
              Product Available
            </label>
          </div>

          {/* SUBMIT */}
          <div className="col-12 text-center">
            <button className="btn btn-primary px-4">
              Add Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProduct;