const HowItWorks = () => {
  return (
    <section className="how-section" id="how">
      <div className="section-header reveal">
        <div>
          <p className="section-eyebrow">Application Guide</p>
          <h2 className="section-title">
            Four Steps to
            <br />
            Perfection
          </h2>
        </div>
        <p className="section-desc">
          No professional training needed. Wyniki's graphene spray polish is
          engineered for the DIY enthusiast who demands professional-grade
          results.
        </p>
      </div>
      <div className="steps-grid">
        <div className="step-card reveal">
          <div className="step-num">01</div>
          <h3 className="step-title">Wash &amp; Dry</h3>
          <p className="step-desc">
            Thoroughly clean with a quality car shampoo. Ensure the surface is
            completely dry — water dilutes the graphene formula.
          </p>
        </div>
        <div className="step-card reveal reveal-delay-1">
          <div className="step-num">02</div>
          <h3 className="step-title">Spray It On</h3>
          <p className="step-desc">
            Hold 20–30cm from the panel and apply an even mist. Work one section
            at a time — hood, roof, boot, then doors.
          </p>
        </div>
        <div className="step-card reveal reveal-delay-2">
          <div className="step-num">03</div>
          <h3 className="step-title">Buff to Shine</h3>
          <p className="step-desc">
            Using a dry microfibre cloth, buff in circular motions until the
            product disappears and a deep, glassy shine is revealed.
          </p>
        </div>
        <div className="step-card reveal reveal-delay-3">
          <div className="step-num">04</div>
          <h3 className="step-title">Admire &amp; Protect</h3>
          <p className="step-desc">
            The graphene layer is now bonded — providing up to 12 months of
            hydrophobic UV protection.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
