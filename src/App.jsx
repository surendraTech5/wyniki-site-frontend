import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

import Cursor from "./components/Cursor";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Stats from "./components/Stats";
import Product from "./components/Product";
import HowItWorks from "./components/HowItWorks";
import Technology from "./components/Technology";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import CartPage from "./pages/CartPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./components/Dashboard";
import Checkout from "./pages/Checkout";

const App = () => {
  const location = useLocation(); // 👈 detect route change

  useEffect(() => {
    // Small timeout ensures DOM is fully rendered before observing
    const timeout = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            }
          });
        },
        { threshold: 0.08 }
      );

      const elements = document.querySelectorAll(".reveal");

      elements.forEach((el) => {
        el.classList.remove("visible"); // reset animation
        observer.observe(el);
      });

    }, 50);

    return () => clearTimeout(timeout);
  }, [location]); // 👈 VERY IMPORTANT

  return (
    <>
      <Cursor />
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Marquee />
              <Stats />
              <Product />
              <HowItWorks />
              <Technology />
              <Testimonials />
              <CTA />
            </>
          }
        />

        <Route path="/cart" element={<CartPage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
<Route
  path="/checkout"
  element={
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  }
/>
      </Routes>

      <Footer />
    </>
  );
};

export default App;