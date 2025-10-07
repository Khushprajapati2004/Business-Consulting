import React from "react";
import "./BusinessGrowth.scss";
import Img from "../../assets/blur.png"; // replace with your image path

const BusinessGrowth = () => {
  return (
    <section className="consulting-section font-albert">
      <div className="container busigrow">
        <div className="consulting-content">
          {/* Left Image */}
          <div className="consulting-image">
            <img src={Img} alt="Business Consulting" />
          </div>

          {/* Right Text */}
          <div className="consulting-text">
            <p className="section-tag">BUSINESS CONSULTING</p>
            <h2 className="section-title">
              Take your small business <br /> since the <span>NEXT</span> level.
            </h2>
            <p className="section-desc">
              Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae
              aliquam malesuada varius felis.
            </p>

            {/* Progress Bars */}
            <div className="progress-wrapper">
              <div className="progress-item">
                <div className="progress-label">
                  <span>overall satisfaction</span>
                  <span>98%</span>
                </div>
                <div className="progress-bar">
                  <div className="fill" style={{ width: "98%" }}></div>
                </div>
              </div>

              <div className="progress-item">
                <div className="progress-label">
                  <span>massa amet</span>
                  <span>80%</span>
                </div>
                <div className="progress-bar">
                  <div className="fill" style={{ width: "80%" }}></div>
                </div>
              </div>

              <div className="progress-item">
                <div className="progress-label">
                  <span>varius felis</span>
                  <span>94%</span>
                </div>
                <div className="progress-bar">
                  <div className="fill" style={{ width: "94%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessGrowth;
