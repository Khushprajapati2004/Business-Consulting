import React from 'react';
import './ContentService.scss';
import BlurImg from '../../../assets/blur.png';

const ContentService = () => {
  return (
    <>
      {/* Hero CTA Section */}
      <section className="main-content">
        <div className="txt-content">
          <h2>
            Want to know more? <br />
            Contact with our business consultant
          </h2>
        </div>

        <div className="btn-div">
          <button className="cta-btn primary">Learn more</button>
        </div>
      </section>

      {/* Card Section */}
      <section>
        <div className="card-service container">
          <div className="left-img">
            <img src={BlurImg} alt="Blur-image" />
          </div>

          <div className="right-service">
            <p className='r-tagline'>Business consulting</p>
            <h2>We work with you to make your vision a reality</h2>
            <p className="txt-btm">
              Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam. 
              Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis.
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContentService;
