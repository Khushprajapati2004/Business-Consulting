import React from 'react';
import Logo1 from '../../assets/PartnerLogo/Logo1.svg';
import Logo2 from '../../assets/PartnerLogo/Logo2.svg';
import Logo3 from '../../assets/PartnerLogo/Logo3.svg';
import Logo4 from '../../assets/PartnerLogo/Logo4.svg';
import Logo5 from '../../assets/PartnerLogo/Logo5.svg';
import './partnerlogo.scss';

const logos = [Logo1, Logo2, Logo3, Logo4, Logo5];

const PartnerLogo = () => {
  return (
    <div className="partner-container">
      <div className="logos-wrapper">
        <div className="logos-track">
          {[...logos, ...logos, ...logos].map((logo, idx) => (
            <img key={idx} src={logo} alt={`Partner Logo ${idx + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PartnerLogo;
