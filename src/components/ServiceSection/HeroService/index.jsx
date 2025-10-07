import React from 'react';
import './HeroService.scss';
import ServiceBgDesign from '../../../assets/service/Servicebgdesign.svg';
import ServiceBg from '../../../assets/service/bgimg1.png';

const HeroService = () => {
  return (
    <div className="bg-color">
      <section className="hero-s-section container font-albert">
        {/* LEFT SECTION */}
        <div className="left_section">
          <p className="tagline-s">Services</p>

          <h2>
            We bring your business to new heights
          </h2>

          <p className="descr">
            Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur vel interdum leo justo at ultricies. Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam.
            Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis.
          </p>

          <div className="btn-div">
            <button className="cta-btn primary">Learn more</button>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="right_section">
          <img src={ServiceBgDesign} alt="Decor" className="bg-design-service" />
          <img src={ServiceBg} alt="Main Visual" className="bg-main-service" />
        </div>
      </section>
    </div>
  );
};

export default HeroService;
