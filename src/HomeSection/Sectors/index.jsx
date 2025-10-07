import React, { useRef } from "react";
import "./sectors.scss";

import realEstate from "../../assets/blur.png";
import agriculture from "../../assets/blur.png";
import travel from "../../assets/blur.png";
import automotive from "../../assets/blur.png";
import financial from "../../assets/blur.png";
import construction from "../../assets/blur.png";
import retail from "../../assets/blur.png";
import logistic from "../../assets/blur.png";

const sectors = [
  { name: "Real Estate", image: realEstate },
  { name: "Agriculture", image: agriculture },
  { name: "Travel", image: travel },
  { name: "Automotive", image: automotive },
  { name: "Financial Services", image: financial },
  { name: "Construction", image: construction },
  { name: "Retail", image: retail },
  { name: "Logistic", image: logistic },
];

const Sectors = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -250, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 250, behavior: "smooth" });
    }
  };

  return (
    <div className="sectors-container">
      {/* ===== Header ===== */}
      <div className="sectors-header font-albert">
        <p className="sub-title">BUSINESS CONSULTING</p>
        <div className="txt">
          <h2>What sectors of the economy do we serve</h2>

          <p className="description">
            <svg
              width="120"
              height="120"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M30 55C43.8071 55 55 43.8071 55 30C55 16.1929 43.8071 5 30 5C16.1929 5 5 16.1929 5 30C5 43.8071 16.1929 55 30 55Z"
                stroke="#000D51"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M30 40L40 30L30 20"
                stroke="#000D51"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M20 30H40"
                stroke="#000D51"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur
            vel interdum leo justo at ultricies. Tincidunt massa amet sagittis
            aliquam turpis volutpat….
          </p>
        </div>
      </div>

      {/* ===== Slider Arrows (visible on small & medium) ===== */}
      <div className="slider-controls">
        <button className="slider-btn left" onClick={scrollLeft}>
          &#10094;
        </button>
        <button className="slider-btn right" onClick={scrollRight}>
          &#10095;
        </button>
      </div>

      {/* ===== Grid / Slider ===== */}
      <div className="sectors-grid" ref={sliderRef}>
        {sectors.map((sector, index) => (
          <div key={index} className="sector-card">
            <img src={sector.image} alt={sector.name} />
            <p className="sector-name">{sector.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sectors;
