import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const { quantity } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Scroll effect + check login
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Section navigation from any route
  const handleSectionNavigate = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 300);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const scrollToProduct = () => {
    handleSectionNavigate("product");
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    toast.success("Logged out successfully");
    navigate("/");
  };

  return (
    <nav id="nav" className={isScrolled ? "scrolled" : ""}>
      <Link to="/" className="logo">
        WYN<span className="acc">I</span>KI
      </Link>

      {/* 🔥 Navigation Links */}
      <ul className="nav-links">
        <li>
          <button onClick={() => handleSectionNavigate("product")}>
            Product
          </button>
        </li>
        <li>
          <button onClick={() => handleSectionNavigate("technology")}>
            Technology
          </button>
        </li>
        <li>
          <button onClick={() => handleSectionNavigate("how")}>
            How To Apply
          </button>
        </li>
        <li>
          <button onClick={() => handleSectionNavigate("reviews")}>
            Reviews
          </button>
        </li>
      </ul>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        {/* ✅ Buy Now */}
        <button className="nav-cta" onClick={scrollToProduct}>
          Buy Now
        </button>

        {/* ✅ Auth Buttons */}
        {!isLoggedIn ? (
          <button
            className="auth-btn login-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>
        ) : (
          <>
            <button
              className="auth-btn dashboard-btn"
              onClick={() => navigate("/dashboard")}
            >
              Dashboard
            </button>

            <button
              className="auth-btn logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}

        {/* ✅ Cart */}
        <div
          className="cart-icon"
          onClick={() => navigate("/cart")}
          style={{ position: "relative", cursor: "pointer" }}
        >
          🛒
          {quantity > 0 && (
            <span className="cart-badge">
              {quantity}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;