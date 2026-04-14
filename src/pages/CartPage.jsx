import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";


const CartPage = () => {
  const navigate = useNavigate();

const handleCheckout = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    toast.info("Please login to continue 🛑");
    navigate("/login");
  } else {
    navigate("/checkout"); // or dashboard or payment page
  }
};
  const {
    quantity,
    increaseQty,
    decreaseQty,
    total,
  } = useContext(CartContext);

  return (
    <section className="cart-page">
      <div className="cart-wrapper reveal">

        <h2 style={{ marginBottom: "30px" }}>Your Cart</h2>

        {quantity === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-card">

              <div className="cart-left">
                <h3>Graphene Spray Polish</h3>
                <p>500ml · Premium Dark Car Formula</p>

                <div className="qty-controls">
                  <button onClick={decreaseQty} className="qty-btn">−</button>
                  <span className="qty-number">{quantity}</span>
                  <button onClick={increaseQty} className="qty-btn">+</button>
                </div>
              </div>

              <div className="cart-right">
                ₹{total.toLocaleString()}
              </div>

            </div>

            <div className="cart-summary">

              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{total.toLocaleString()}</span>
              </div>

              <div className="summary-row">
                <span>Shipping</span>
                <span className="free">Free</span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
<button
  onClick={handleCheckout}
  className="checkout-btn"
>
  Proceed to Checkout
</button>
            </div>
          </>
        )}

      </div>
    </section>
  );
};

export default CartPage;