import React from "react";

const Marquee = () => {
  const items = [
    "Graphene Protection",
    "Deep Gloss Shine",
    "Easy Spray Application",
    "UV Defence",
    "Made in India",
    "For Dark Vehicles",
  ];

  return (
    <div className="marquee-strip">
      <div className="marquee-inner">
        {[...items, ...items].map((item, idx) => (
          <React.Fragment key={idx}>
            <span className="marquee-item">{item}</span>
            <span className="msep"> ✦ </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
