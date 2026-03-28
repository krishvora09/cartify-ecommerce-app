import React, { useContext, useState, useEffect } from "react";
import AppContext from "../Context/Context";
import axios from "axios";
import CheckoutPopup from "./CheckoutPopup";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(AppContext);

  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [showModal, setShowModal] = useState(false);

  /* ================= FETCH ================= */

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:8080/api/products");

      const updated = cart
        .map((item) => {
          const p = res.data.find((x) => x.id === item.id);
          if (!p) return null;

          return {
            ...item,
            ...p,
            imageUrl: p.imageUrl,
          };
        })
        .filter(Boolean);

      setCartItems(updated);
    };

    if (cart.length) fetchData();
    else setCartItems([]);
  }, [cart]);

  /* ================= TOTAL ================= */

  useEffect(() => {
    setTotalPrice(
      cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0)
    );
  }, [cartItems]);

  /* ================= ACTIONS ================= */

  const inc = (id) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id && i.quantity < i.stockQuantity
          ? { ...i, quantity: i.quantity + 1 }
          : i
      )
    );
  };

  const dec = (id) => {
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, quantity: Math.max(1, i.quantity - 1) }
          : i
      )
    );
  };

  const removeItem = (id) => {
    removeFromCart(id);
    setCartItems((prev) => prev.filter((i) => i.id !== id));
  };

  /* ================= CHECKOUT ================= */

  const handleCheckout = async () => {
    try {
      for (const item of cartItems) {
        const updated = {
          ...item,
          stockQuantity: item.stockQuantity - item.quantity,
        };

        delete updated.imageUrl;

        const formData = new FormData();
        formData.append("imageFile", new Blob([]));
        formData.append(
          "product",
          new Blob([JSON.stringify(updated)], {
            type: "application/json",
          })
        );

        await axios.put(
          `http://localhost:8080/api/product/${item.id}`,
          formData
        );
      }

      clearCart();
      setCartItems([]);
      setShowModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= UI ================= */

  return (
    <div style={{ marginTop: "90px", padding: "20px" }}>
      <div style={container}>
        <h2 style={{ marginBottom: "20px" }}>Shopping Bag</h2>

        {cartItems.length === 0 ? (
          <h4 style={{ textAlign: "center" }}>Your cart is empty</h4>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} style={card}>
                {/* LEFT */}
                <div style={left}>
                  <img src={item.imageUrl} alt="" style={img} />
                  <div>
                    <p style={brand}>{item.brand}</p>
                    <h5>{item.name}</h5>
                  </div>
                </div>

                {/* CENTER */}
                <div style={qtyBox}>
                  <button style={btn} onClick={() => inc(item.id)}>
                    +
                  </button>
                  <span>{item.quantity}</span>
                  <button style={btn} onClick={() => dec(item.id)}>
                    −
                  </button>
                </div>

                {/* PRICE */}
                <h5>₹ {item.price * item.quantity}</h5>

                {/* DELETE */}
                <button style={deleteBtn} onClick={() => removeItem(item.id)}>
                  🗑
                </button>
              </div>
            ))}

            {/* TOTAL */}
            <h2 style={{ textAlign: "center", marginTop: "20px" }}>
              Total: ₹ {totalPrice}
            </h2>

            {/* CHECKOUT */}
            <button style={checkoutBtn} onClick={() => setShowModal(true)}>
              Checkout
            </button>
          </>
        )}
      </div>

      <CheckoutPopup
        show={showModal}
        handleClose={() => setShowModal(false)}
        cartItems={cartItems}
        totalPrice={totalPrice}
        handleCheckout={handleCheckout}
      />
    </div>
  );
};

/* ================= STYLES ================= */

const container = {
  maxWidth: "850px",
  margin: "auto",
  padding: "25px",
  borderRadius: "16px",
  background: "var(--card-bg-clr)",
};

const card = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "15px",
  marginBottom: "15px",
  borderRadius: "12px",
  background: "var(--body_background)",
};

const left = {
  display: "flex",
  alignItems: "center",
  gap: "15px",
};

const img = {
  width: "70px",
  height: "70px",
  borderRadius: "10px",
  objectFit: "cover",
};

const brand = {
  fontSize: "12px",
  opacity: "0.7",
};

const qtyBox = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const btn = {
  border: "none",
  padding: "6px 10px",
  borderRadius: "6px",
  background: "#6366f1",
  color: "#fff",
  cursor: "pointer",
};

const deleteBtn = {
  border: "none",
  background: "transparent",
  fontSize: "18px",
  cursor: "pointer",
};

const checkoutBtn = {
  width: "100%",
  marginTop: "20px",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
};

export default Cart;