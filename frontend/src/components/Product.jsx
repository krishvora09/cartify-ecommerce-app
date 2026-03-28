import { useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import AppContext from "../Context/Context";
import axios from "../axios";

const Product = () => {
  const { id } = useParams();
  const { addToCart, removeFromCart, refreshData } =
    useContext(AppContext);

  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  /* ================= FETCH PRODUCT ================= */

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(
          `http://localhost:8080/api/product/${id}`
        );
        setProduct(response.data);
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    fetchProduct();
  }, [id]);

  /* ================= ACTIONS ================= */

  const deleteProduct = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/product/${id}`);
      removeFromCart(id);
      alert("Product deleted successfully");
      refreshData();
      navigate("/");
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleEditClick = () => {
    navigate(`/product/update/${id}`);
  };

  const handleAddToCart = () => {
    addToCart(product);
    alert("Product added to cart");
  };

  /* ================= UI ================= */

  if (!product) {
    return (
      <h2 className="text-center" style={{ padding: "10rem" }}>
        Loading...
      </h2>
    );
  }

  return (
    <div
      className="containers"
      style={{
        display: "flex",
        gap: "2rem",
        padding: "2rem",
        alignItems: "flex-start",
      }}
    >
      {/* IMAGE */}
      <div style={{ flex: 1 }}>
        <img
          src={product.imageUrl}
          alt={product.name}
          style={{
            width: "100%",
            maxWidth: "400px",
            borderRadius: "12px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          }}
        />
      </div>

      {/* DETAILS */}
      <div className="right-column" style={{ flex: 1 }}>
        <div className="product-description">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "10px",
            }}
          >
            <span style={{ fontSize: "1rem", opacity: 0.7 }}>
              {product.category}
            </span>

            <span style={{ fontSize: "0.9rem", opacity: 0.7 }}>
              Listed:{" "}
              {new Date(product.releaseDate).toLocaleDateString()}
            </span>
          </div>

          <h1
            style={{
              fontSize: "2rem",
              textTransform: "capitalize",
              marginBottom: "5px",
            }}
          >
            {product.name}
          </h1>

          <p style={{ opacity: 0.7 }}>{product.brand}</p>

          <h6 style={{ marginTop: "15px" }}>Description</h6>
          <p>{product.description}</p>
        </div>

        {/* PRICE + ACTIONS */}
        <div className="product-price">
          <span
            style={{
              fontSize: "2rem",
              fontWeight: "bold",
              display: "block",
              margin: "10px 0",
            }}
          >
            ₹ {product.price}
          </span>

          <button
            className="cart-btn"
            onClick={handleAddToCart}
            disabled={!product.productAvailable}
            style={{
              padding: "12px 20px",
              borderRadius: "8px",
              border: "none",
              cursor: product.productAvailable
                ? "pointer"
                : "not-allowed",
              background: product.productAvailable
                ? "linear-gradient(135deg,#6366f1,#8b5cf6)"
                : "#ccc",
              color: "#fff",
              fontWeight: "500",
              marginBottom: "10px",
            }}
          >
            {product.productAvailable
              ? "Add to Cart"
              : "Out of Stock"}
          </button>

          <h6>
            Stock:{" "}
            <span style={{ color: "green", fontWeight: "bold" }}>
              {product.stockQuantity}
            </span>
          </h6>
        </div>

        {/* UPDATE + DELETE */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <button
            onClick={handleEditClick}
            style={btnPrimary}
          >
            Update
          </button>

          <button
            onClick={deleteProduct}
            style={btnDanger}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= BUTTON STYLES ================= */

const btnPrimary = {
  padding: "10px 18px",
  background: "#6366f1",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

const btnDanger = {
  padding: "10px 18px",
  background: "#dc3545",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Product;