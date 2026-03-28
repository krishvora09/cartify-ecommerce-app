import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import unplugged from "../assets/unplugged.png";
import Context from "../Context/Context";
import PropTypes from "prop-types";

const Home = ({ selectedCategory = "" }) => {
  const navigate = useNavigate();
  const { addToCart } = useContext(Context);

  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ================= */

  const fetchProducts = async () => {
    try {
      setLoading(true);

      let url = `http://localhost:8080/api/products/paginated?page=${currentPage}&size=8`;

      if (selectedCategory && selectedCategory.trim() !== "") {
        url += `&category=${encodeURIComponent(selectedCategory.trim())}`;
      }

      const res = await axios.get(url);

      setProducts(res.data.content || []);
      setTotalPages(res.data.totalPages || 0);
    } catch (err) {
      console.error(err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setCurrentPage(0);
  }, [selectedCategory]);

  useEffect(() => {
    fetchProducts();
  }, [currentPage, selectedCategory]);

  /* ================= ADD TO CART ================= */

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
    alert(product.name + " added to cart");
  };

  /* ================= UI ================= */

  if (loading) {
    return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  }

  if (products.length === 0) {
    return (
      <div style={{ textAlign: "center" }}>
        <img src={unplugged} width="150" alt="empty" />
        <h2>No Products Available</h2>
      </div>
    );
  }

  return (
    <>
      {/* GRID */}
      <div style={gridStyle}>
        {products.map((p) => (
          <div
            key={p.id}
            style={cardStyle}
            onClick={() => navigate(`/product/${p.id}`)}
          >
            {/* IMAGE */}
            <img
              src={p.imageUrl}
              alt={p.name}
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/150")
              }
              style={imageStyle}
            />

            {/* DETAILS */}
            <div style={contentStyle}>
              <h5 style={titleStyle}>{p.name}</h5>
              <p style={brandStyle}>{p.brand}</p>
              <h5 style={priceStyle}>₹{p.price}</h5>
            </div>

            {/* BUTTON */}
            <div style={btnWrapper}>
              <button
                style={{
                  ...buttonStyle,
                  background: p.productAvailable
                    ? "linear-gradient(135deg, #ff7a18, #ff4b2b)"
                    : "#999",
                  color: "#fff",
                  boxShadow: p.productAvailable
                    ? "0 4px 12px rgba(255, 75, 43, 0.4)"
                    : "none",
                  cursor: p.productAvailable ? "pointer" : "not-allowed",
                }}
                disabled={!p.productAvailable}
                onClick={(e) => handleAddToCart(e, p)}
                onMouseEnter={(e) => {
                  if (p.productAvailable) {
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow =
                      "0 6px 18px rgba(255, 75, 43, 0.6)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "none";
                  e.target.style.boxShadow =
                    "0 4px 12px rgba(255, 75, 43, 0.4)";
                }}
              >
                {p.productAvailable ? "Add to Cart" : "Out of Stock"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div style={paginationStyle}>
          <button
            style={pageBtn}
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 0}
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              style={{
                ...pageBtn,
                background:
                  currentPage === i
                    ? "linear-gradient(135deg, #ff7a18, #ff4b2b)"
                    : "#ddd",
                color: currentPage === i ? "#fff" : "#000",
              }}
              onClick={() => setCurrentPage(i)}
            >
              {i + 1}
            </button>
          ))}

          <button
            style={pageBtn}
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages - 1}
          >
            Next
          </button>
        </div>
      )}
    </>
  );
};

/* ================= STYLES ================= */

const gridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 300px))",
  justifyContent: "center",
  gap: "25px",
  padding: "20px",
  marginTop: "30px",
};

const cardStyle = {
  width: "280px",
  borderRadius: "16px",
  overflow: "hidden",
  background: "var(--card-bg-clr)",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  cursor: "pointer",
  transition: "0.3s",
  margin: "10px 0"
};

const imageStyle = {
  width: "100%",
  height: "180px",
  objectFit: "cover",
};

const contentStyle = {
  padding: "12px",
};

const titleStyle = {
  fontWeight: "600",
};

const brandStyle = {
  fontSize: "0.8rem",
  color: "gray",
};

const priceStyle = {
  marginTop: "10px",
};

const btnWrapper = {
  display: "flex",
  justifyContent: "center",
  padding: "12px",
};

const buttonStyle = {
  width: "85%",
  padding: "10px",
  borderRadius: "12px",
  border: "none",
  fontWeight: "600",
  fontSize: "15px",
  transition: "0.2s",
};

const paginationStyle = {
  display: "flex",
  justifyContent: "center",
  gap: "10px",
  margin: "20px 0 0 0",
};

const pageBtn = {
  padding: "8px 14px",
  borderRadius: "8px",
  border: "none",
  cursor: "pointer",
};

Home.propTypes = {
  selectedCategory: PropTypes.string,
};

export default Home;