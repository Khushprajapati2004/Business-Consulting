import React from 'react';
import './HeroAbout.scss';
import AboutBgDesign from '../../assets/About/aboutbgdesign.svg';
import AboutBg from '../../assets/About/aboutmainbg.png';

const HeroAbout = () => {
  return (
    <div className="bg-color">
      <section className="hero-a-section container font-albert">
        {/* LEFT SECTION */}
        <div className="left_section">
          <p className="tagline-s">About us</p>

          <h2 className='about_title'>
            We help our clients constantly see the bigger picture
          </h2>

          <p className="descr">
            Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis id neque...
          </p>

          <div className="btn-div">
            <button className="cta-btn primary">Learn more</button>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="right_section_about">
          <img src={AboutBgDesign} alt="Decor" className="bg-design-About" />
          <img src={AboutBg} alt="Main Visual" className="bg-main-About" />
        </div>
      </section>
    </div>
  );
};

export default HeroAbout;
