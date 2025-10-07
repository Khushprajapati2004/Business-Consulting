import React from 'react';
import './HeroSection.scss';
import BgDesign from '../../assets/bgdesign.svg';
import Bg from '../../assets/bg.svg';

const HeroSection = () => {
  return (
    <div className='bg-color'>
      <section className="hero-section container font-albert">
        {/* LEFT SECTION */}
        <div className="left_section">
          <p className="tagline">Business consulting</p>

          <h2>
            Ultimate Solutions for <br /> Modern Businesses
          </h2>

          <p className="description">
            Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis id neque.
          </p>

          <div className="grid-section">
            <p>
              <span className="icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 25.667C20.443 25.667 25.667 20.443 25.667 14C25.667 7.556 20.443 2.333 14 2.333C7.557 2.333 2.333 7.556 2.333 14C2.333 20.443 7.557 25.667 14 25.667Z" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 18.667L18.667 14L14 9.333" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.333 14H18.667" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Strategic excellence
            </p>

            <p>
              <span className="icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 25.667C20.443 25.667 25.667 20.443 25.667 14C25.667 7.556 20.443 2.333 14 2.333C7.557 2.333 2.333 7.556 2.333 14C2.333 20.443 7.557 25.667 14 25.667Z" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 18.667L18.667 14L14 9.333" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.333 14H18.667" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Business consulting
            </p>

            <p>
              <span className="icon">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 25.667C20.443 25.667 25.667 20.443 25.667 14C25.667 7.556 20.443 2.333 14 2.333C7.557 2.333 2.333 7.556 2.333 14C2.333 20.443 7.557 25.667 14 25.667Z" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 18.667L18.667 14L14 9.333" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M9.333 14H18.667" stroke="#2460FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Innovation
            </p>
          </div>

          <div className="btn-div">
            <button className="cta-btn secondary">Button</button>
            <button className="cta-btn primary">Learn more</button>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="right_section">
          <img src={BgDesign} alt="Decor" className="bg-design" />
          <img src={Bg} alt="Main Visual" className="bg-main" />
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
