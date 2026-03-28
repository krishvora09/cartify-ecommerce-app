import React, { useEffect, useState } from "react";
import axios from "axios";

const Navbar = ({ onSelectCategory }) => {
  const getInitialTheme = () => {
    return localStorage.getItem("theme") || "light-theme";
  };

  const [theme, setTheme] = useState(getInitialTheme());
  const [categories, setCategories] = useState([]);

  const [input, setInput] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [noResults, setNoResults] = useState(false);

  // ✅ Fetch categories dynamically
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/products");

      const uniqueCategories = [
        "All",
        ...new Set(res.data.map((item) => item.category)),
      ];

      setCategories(uniqueCategories);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Search
  const handleChange = async (value) => {
    setInput(value);

    if (value.length > 0) {
      setShowSearchResults(true);

      try {
        const res = await axios.get(
          `http://localhost:8080/api/products/search?keyword=${value}`
        );
        setSearchResults(res.data);
        setNoResults(res.data.length === 0);
      } catch (err) {
        console.error(err);
      }
    } else {
      setShowSearchResults(false);
      setSearchResults([]);
      setNoResults(false);
    }
  };

  // ✅ Category select
  const handleCategorySelect = (category) => {
    onSelectCategory(category === "All" ? "" : category);
  };

  // ✅ Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === "dark-theme" ? "light-theme" : "dark-theme";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
  };

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <nav className="navbar navbar-expand-lg fixed-top bg-body shadow-sm">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold" href="/">
            Cartify
          </a>

          <button
            className="navbar-toggler"
            data-bs-toggle="collapse"
            data-bs-target="#nav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="nav">
            {/* LEFT */}
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link" href="/">Home</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="/add_product">Add Product</a>
              </li>

              {/* ✅ Categories */}
              <li className="nav-item dropdown">
                <button
                  className="nav-link dropdown-toggle btn btn-link"
                  data-bs-toggle="dropdown"
                >
                  Categories
                </button>

                <ul className="dropdown-menu">
                  {categories.map((c) => (
                    <li key={c}>
                      <button
                        className="dropdown-item"
                        onClick={() => handleCategorySelect(c)}
                      >
                        {c}
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            </ul>

            {/* RIGHT */}
            <div className="d-flex align-items-center gap-3 position-relative">
              {/* ✅ Theme */}
              <button
                onClick={toggleTheme}
                style={{
                  border: "none",
                  background: "transparent",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                {theme === "dark-theme" ? "🌙" : "☀️"}
              </button>

              {/* Cart */}
              <a href="/cart" className="nav-link">🛒</a>

              {/* Search */}
              <div className="position-relative">
                <input
                  className="form-control"
                  placeholder="Search..."
                  value={input}
                  onChange={(e) => handleChange(e.target.value)}
                />

                {showSearchResults && (
                  <ul
                    className="list-group position-absolute w-100"
                    style={{
                      top: "100%",
                      zIndex: 1000,
                      maxHeight: "250px",
                      overflowY: "auto",
                    }}
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map((item) => (
                        <li key={item.id} className="list-group-item">
                          <a href={`/product/${item.id}`}>
                            {item.name}
                          </a>
                        </li>
                      ))
                    ) : (
                      noResults && (
                        <li className="list-group-item text-danger">
                          No products found
                        </li>
                      )
                    )}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* ✅ FIXED spacing */}
      <div style={{ height: "70px" }}></div>
    </>
  );
};

export default Navbar;