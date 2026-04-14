import React from "react";

const Stats = () => {
  return (
    <div className="stats-strip">
      <div className="stat-item si-g reveal">
        <div className="stat-num">2X</div>
        <div className="stat-label">Harder than Ceramic</div>
      </div>
      <div className="stat-item si-w reveal reveal-delay-1">
        <div className="stat-num">9H</div>
        <div className="stat-label">Pencil Hardness</div>
      </div>
      <div className="stat-item si-r reveal reveal-delay-2">
        <div className="stat-num">12M</div>
        <div className="stat-label">Lasting Protection</div>
      </div>
      <div className="stat-item si-g reveal reveal-delay-3">
        <div className="stat-num">100%</div>
        <div className="stat-label">Made in India</div>
      </div>
    </div>
  );
};

export default Stats;
