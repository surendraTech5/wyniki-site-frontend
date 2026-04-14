const Testimonials = () => {
  return (
    <section className="testimonials" id="reviews">
      <div className="testimonials-header reveal">
        <p
          className="section-eyebrow"
          style={{ textAlign: "center", marginBottom: "12px" }}
        >
          Customer Stories
        </p>
        <h2 className="section-title" style={{ textAlign: "center" }}>
          What India's Car Lovers Say
        </h2>
      </div>
      <div className="testimonials-grid">
        <div className="testi-card reveal">
          <div className="testi-stars">★★★★★</div>
          <p className="testi-text">
            "My Thar is midnight black and always looked dull after a wash. One
            application of Wyniki and it looked like it just rolled out of the
            showroom. The depth is insane."
          </p>
          <div className="testi-author">Aakash Mehta</div>
          <div className="testi-loc">Mumbai, Maharashtra</div>
        </div>
        <div className="testi-card reveal reveal-delay-1">
          <div className="testi-stars">★★★★★</div>
          <p className="testi-text">
            "I've tried ceramic coating worth ₹12,000 and honestly Wyniki gives
            80% of that result for a fraction of the cost. My navy Creta has
            never looked this good."
          </p>
          <div className="testi-author">Priyanka Sharma</div>
          <div className="testi-loc">Bengaluru, Karnataka</div>
        </div>
        <div className="testi-card reveal reveal-delay-2">
          <div className="testi-stars">★★★★★</div>
          <p className="testi-text">
            "Bought this skeptically for my black Innova. Applied it in my
            parking lot in 20 minutes. The water beading effect alone is worth
            every rupee."
          </p>
          <div className="testi-author">Rajesh Iyer</div>
          <div className="testi-loc">Chennai, Tamil Nadu</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
