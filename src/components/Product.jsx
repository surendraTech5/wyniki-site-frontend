import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
const Product = () => {
  const { addToCart } = useContext(CartContext);
  const handleAddToCart = () => {
  addToCart();
  toast.success("🛒 Product added to cart!", {
    position: "top-right",
    autoClose: 2000,
  });
};
  return (
    <section className="product-section" id="product">
      <div className="product-visual reveal">
        <div className="bottle-container">
          <div className="bottle-glow"></div>
          {/* Inline SVG preserved with React camelCase formatting */}
          <svg
            className="bottle-svg"
            width="280"
            height="460"
            viewBox="0 0 280 460"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="bodyG" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#141418" />
                <stop offset="35%" stopColor="#1e1e26" />
                <stop offset="65%" stopColor="#252530" />
                <stop offset="100%" stopColor="#0d0d10" />
              </linearGradient>
              <linearGradient id="shineG" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="45%" stopColor="rgba(245,243,239,0.06)" />
                <stop offset="100%" stopColor="transparent" />
              </linearGradient>
              <linearGradient id="capG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#282830" />
                <stop offset="100%" stopColor="#111116" />
              </linearGradient>
            </defs>
            <rect
              x="108"
              y="22"
              width="64"
              height="76"
              rx="8"
              fill="url(#capG)"
            />
            <rect x="120" y="14" width="40" height="16" rx="4" fill="#1c1c24" />
            <rect x="134" y="2" width="12" height="20" rx="4" fill="#009246" />
            <path
              d="M108 90 Q100 112 80 132 L80 398 Q80 420 92 428 L188 428 Q200 420 200 398 L200 132 Q180 112 172 90 Z"
              fill="url(#bodyG)"
            />
            <path
              d="M108 90 Q100 112 80 132 L80 398 Q80 420 92 428 L188 428 Q200 420 200 398 L200 132 Q180 112 172 90 Z"
              fill="url(#shineG)"
            />
            <rect
              x="88"
              y="180"
              width="104"
              height="198"
              rx="3"
              fill="#080810"
            />
            <rect
              x="88"
              y="180"
              width="104"
              height="198"
              rx="3"
              fill="none"
              stroke="rgba(0,146,70,0.35)"
              strokeWidth="1"
            />
            <rect x="88" y="180" width="35" height="5" fill="#009246" />
            <rect
              x="123"
              y="180"
              width="34"
              height="5"
              fill="#f5f3ef"
              opacity="0.8"
            />
            <rect x="157" y="180" width="35" height="5" fill="#ce2b37" />
            <text
              x="140"
              y="222"
              textAnchor="middle"
              fontFamily="'Bebas Neue', sans-serif"
              fontSize="24"
              fill="#f5f3ef"
              letterSpacing="4"
            >
              WYNIKI
            </text>
            <text
              x="140"
              y="238"
              textAnchor="middle"
              fontFamily="'DM Sans', sans-serif"
              fontSize="6.5"
              fill="rgba(245,243,239,0.45)"
              letterSpacing="2.5"
            >
              PREMIUM CAR CARE
            </text>
            <rect x="107" y="245" width="15" height="2" fill="#009246" />
            <rect
              x="122"
              y="245"
              width="16"
              height="2"
              fill="rgba(255,255,255,0.55)"
            />
            <rect x="138" y="245" width="15" height="2" fill="#ce2b37" />
            <polygon
              points="140,260 152,267 152,281 140,288 128,281 128,267"
              fill="none"
              stroke="rgba(0,146,70,0.6)"
              strokeWidth="1"
            />
            <text
              x="140"
              y="278"
              textAnchor="middle"
              fontFamily="'DM Sans', sans-serif"
              fontSize="5"
              fill="rgba(0,146,70,0.85)"
              letterSpacing="1"
            >
              GRAPHENE
            </text>
            <text
              x="140"
              y="305"
              textAnchor="middle"
              fontFamily="'Cormorant Garamond', serif"
              fontSize="11"
              fill="rgba(245,243,239,0.6)"
              letterSpacing="1.5"
              fontStyle="italic"
            >
              Spray Polish
            </text>
            <text
              x="140"
              y="322"
              textAnchor="middle"
              fontFamily="'DM Sans', sans-serif"
              fontSize="6.5"
              fill="rgba(245,243,239,0.3)"
              letterSpacing="1.5"
            >
              FOR DARK VEHICLES
            </text>
            <rect x="88" y="370" width="35" height="4" fill="#009246" />
            <rect
              x="123"
              y="370"
              width="34"
              height="4"
              fill="#f5f3ef"
              opacity="0.55"
            />
            <rect x="157" y="370" width="35" height="4" fill="#ce2b37" />
            <ellipse
              cx="140"
              cy="426"
              rx="54"
              ry="7"
              fill="rgba(0,146,70,0.08)"
            />
          </svg>
          <div className="product-badge">
            Made
            <br />
            in
            <br />
            India
          </div>
        </div>
      </div>

      <div className="reveal reveal-delay-2">
        <p className="product-eyebrow">Signature Product</p>
        <h2 className="product-title">
          Graphene Spray
          <br />
          <em>Polish</em> for Dark Cars
        </h2>
        <p className="product-desc">
          The first Indian graphene spray polish engineered specifically for
          dark-colored vehicles. Our formula bonds with paintwork at the
          molecular level...
        </p>
        <ul className="features-list">
          <li>
            <span className="fdot fdg"></span>Graphene formula creates a
            hydrophobic barrier that repels water, dust, and UV rays
          </li>
          <li>
            <span className="fdot fdw"></span>Enhances depth and clarity of dark
            paint — black, midnight blue, charcoal, and more
          </li>
          <li>
            <span className="fdot fdr"></span>No curing time. Spray, buff, done
            — zero streaks guaranteed
          </li>
          <li>
            <span className="fdot fdg"></span>Safe for all clear coats and
            factory finishes
          </li>
          <li>
            <span className="fdot fdw"></span>Proudly formulated and
            manufactured in India
          </li>
        </ul>
        <div className="price-row">
          <div>
            <div className="price">₹1,499</div>
            <div className="price-sub">500ml · Free Shipping</div>
          </div>
          <div className="price-made">
            Proudly
            <br />
            <strong>Made in India 🇮🇳</strong>
          </div>
        </div>
        <div className="product-btns">
<button className="btn-primary" onClick={handleAddToCart}>
  <span className="bl">Add to Cart</span>
</button>
          <a href="#technology" className="btn-ghost">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default Product;
