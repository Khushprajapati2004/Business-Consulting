import React from "react";
import { FaPlay } from "react-icons/fa";
import "./BusinessConsulting.scss";
import BlurImg from "../../../assets/blur.png"

const BusinessConsulting = () => {
  return (
    <section className="business-section-s">
      {/* Top Text */}
      <div className="text-top container">
        <p className="tagline-b">BUSINESS CONSULTING</p>
        <h2>A business that thrives on the knowledge <br /> and insight of the leaders</h2>
      </div>

      {/* Video Section */}
      <div className="video-wrapper container">
        <div className="video-thumbnail">
            <img src={BlurImg} alt="" />
          <button className="play-btn">
            <FaPlay size={30} />
          </button>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-bottom container">
        <p>
          Sed lorem ut nulla tortor sit eget felis. Integer malesuada
          curabitur vel interdum leo justo at ultricies. Sit aliquet tempus
          elementum ac nibh lorem nulla morbi nullam. Tincidunt massa amet
          sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis.
        </p>
        <p>
          Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam.
          Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae
          aliquam malesuada varius felis.
        </p>
      </div>
    </section>
  );
};

export default BusinessConsulting;
