import React, { useMemo } from "react";

const Hero = () => {
  const particles = useMemo(() => {
    const colors = ["g", "g", "g", "g", "w", "w", "r", "r"];
    const result = [];
    colors.forEach((c) => {
      for (let k = 0; k < 4; k++) {
        result.push({
          colorClass: `particle ${c}`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          dur: `${5 + Math.random() * 9}s`,
          delay: `${Math.random() * 5}s`,
          tx: `${(Math.random() - 0.5) * 70}px`,
          ty: `${(Math.random() - 0.5) * 70}px`,
        });
      }
    });
    return result;
  }, []);

  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="hero-ray"></div>
      <div className="particles">
        {particles.map((p, idx) => (
          <div
            key={idx}
            className={p.colorClass}
            style={{
              left: p.left,
              top: p.top,
              "--dur": p.dur,
              "--delay": p.delay,
              "--tx": p.tx,
              "--ty": p.ty,
            }}
          ></div>
        ))}
      </div>
      <div style={{ position: "relative", zIndex: 2, paddingTop: "6rem" }}>
        <p className="hero-eyebrow">Premium Car Care · Made in India</p>
        <h1 style={{ marginTop: "12px" }} className="hero-title">
          YOUR CAR
          <br />
          <span className="t-green">DESERVES</span>
          <br />
          <span className="t-red">GRAPHENE</span>
        </h1>
        <p className="hero-sub">
          Revolutionary graphene-infused spray polish, engineered for
          dark-colored vehicles. Apply in minutes. Protected for months.
        </p>
        <div className="hero-actions">
          <a href="#product" className="btn-primary">
            <span className="bl">Explore the Product</span>
          </a>
          <a href="#how" className="btn-ghost">
            See How It Works
          </a>
        </div>
      </div>
      <div className="scroll-hint">
        <span className="scroll-line"></span>
        Scroll to discover
      </div>
    </section>
  );
};

export default Hero;
