import React from "react";

const Technology = () => {
  return (
    <section className="tech-section" id="technology">
      <div className="tech-visual reveal">
        <div className="hex-grid">
          <div
            className="hex-layer"
            style={{
              width: "70px",
              height: "70px",
              "--hdur": "3s",
              "--hdelay": "0s",
            }}
          ></div>
          <div
            className="hex-layer"
            style={{
              width: "130px",
              height: "130px",
              "--hdur": "4s",
              "--hdelay": ".5s",
            }}
          ></div>
          <div
            className="hex-layer"
            style={{
              width: "195px",
              height: "195px",
              "--hdur": "5s",
              "--hdelay": "1s",
            }}
          ></div>
          <div
            className="hex-layer"
            style={{
              width: "265px",
              height: "265px",
              "--hdur": "6s",
              "--hdelay": "1.5s",
            }}
          ></div>
          <div
            className="hex-layer"
            style={{
              width: "338px",
              height: "338px",
              "--hdur": "7s",
              "--hdelay": "2s",
            }}
          ></div>
          <div
            className="hex-layer"
            style={{
              width: "412px",
              height: "412px",
              "--hdur": "8.5s",
              "--hdelay": ".3s",
            }}
          ></div>
        </div>
        <div className="hex-center"></div>
        <div className="hex-label">GRAPHENE LATTICE</div>
      </div>
      <div className="reveal reveal-delay-2">
        <p className="section-eyebrow">The Science</p>
        <h2 className="tech-title">
          One Atom Thick.
          <br />
          <em>Infinitely</em> <span className="t-green">Powerful.</span>
        </h2>
        <p className="tech-desc">
          Graphene — a single layer of carbon atoms in a hexagonal lattice — is
          200× stronger than steel and an extraordinary conductor of heat.
          Applied to your paint, it forms invisible armor that cannot be seen
          but always felt.
        </p>
        <div className="tech-specs">
          <div className="spec-row">
            <span className="spec-key">Material</span>
            <span className="spec-val">Functionalized Graphene Oxide</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">Hardness</span>
            <span className="spec-val">9H Pencil Scale</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">Water Contact Angle</span>
            <span className="spec-val">&gt; 110°</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">UV Resistance</span>
            <span className="spec-val">Full Spectrum Block</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">Thermal Dissipation</span>
            <span className="spec-val">Active Heat Spread</span>
          </div>
          <div className="spec-row">
            <span className="spec-key">Longevity</span>
            <span className="spec-val">Up to 12 Months</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Technology;
