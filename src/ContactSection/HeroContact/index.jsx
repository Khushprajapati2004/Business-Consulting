import React from 'react';
import './HeroContact.scss';
import ContactBgDesign from '../../assets/contact/contactbgdesign.svg';
import ContactBg from '../../assets/contact/contactbgmain.png';

const HeroAbout = () => {
  return (
    <div className="bg-color">
      <section className="hero-c-section container font-albert">
        {/* LEFT SECTION */}
        <div className="left_section">
          <p className="tagline-c">Contact Us</p>

          <h2 className='contact_title'>
            Always on the lookout for a better way
          </h2>

          <p className="descr">
            Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis. 
            Risus aliquam aliquam consequat habitant. Id elit turpis amet vel at sapien.
          </p>

          <div className="btn-div">
            <button className="cta-btn primary">Learn more</button>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="right_section_contact">
          <img src={ContactBgDesign} alt="Decor" className="bg-design-Contact" />
          <img src={ContactBg} alt="Main Visual" className="bg-main-Contact" />
        </div>
      </section>
    </div>
  );
};

export default HeroAbout;
