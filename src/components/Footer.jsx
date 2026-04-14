import React from "react";

const Footer = () => {
  return (
    <footer>
      <div className="footer-tricolore">
        <div className="ftc-g"></div>
        <div className="ftc-w"></div>
        <div className="ftc-r"></div>
      </div>
      <div className="footer-grid">
        <div>
          <a href="#" className="footer-logo">
            WYNIKI
          </a>
          <p className="footer-brand-desc">
            Premium car care for India's road warriors. We believe your vehicle
            deserves the finest protection — engineered here, for here.
          </p>
          <p className="footer-made">🇮🇳 Proudly Made in India</p>
        </div>
        <div>
          <p className="footer-col-title">Products</p>
          <ul className="footer-links">
            <li>
              <a href="#">Graphene Spray Polish</a>
            </li>
            <li>
              <a href="#">Coming Soon: Wash Shampoo</a>
            </li>
            <li>
              <a href="#">Coming Soon: Clay Bar</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Company</p>
          <ul className="footer-links">
            <li>
              <a href="#">Our Story</a>
            </li>
            <li>
              <a href="#">Technology</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Press</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-col-title">Support</p>
          <ul className="footer-links">
            <li>
              <a href="#">How to Apply</a>
            </li>
            <li>
              <a href="#">Shipping Policy</a>
            </li>
            <li>
              <a href="#">Returns</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2024 Wyniki Car Care. All rights reserved.</span>
        <span style={{ color: "var(--green)" }}>
          Formulated &amp; Manufactured in India
        </span>
        <span>Privacy · Terms · Returns</span>
      </div>
    </footer>
  );
};

export default Footer;
