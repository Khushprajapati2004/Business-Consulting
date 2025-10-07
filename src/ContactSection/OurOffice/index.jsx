import React from "react";
import "./OurOffice.scss";
import BlurImg from '../../assets/blur.png'

const offices = [
  {
    id: 1,
    title: "New - York",
    address: "7914 Lees Creek St. Dayton, OH 45420",
    email: "gamma@sbcglobal.net",
    phone: "(246) 917-5787",
    img: BlurImg, 
  },
  {
    id: 2,
    title: "London",
    address: "506 Division Road Pembroke Pines, FL 33028",
    email: "jaxweb@verizon.net",
    phone: "(644) 911-3520",
    img: BlurImg, 
  },
  {
    id: 3,
    title: "Brussels",
    address: "8592 Fairground St. Tallahassee, FL 32303",
    email: "aibrahim@sbcglobal.net",
    phone: "(360) 476-4400",
    img: BlurImg, 
  },
];

const OurOffice = () => {
  return (
    <section className="our-offices font-albert">
      <div className="header container">
        <p className="small-title">BUSINESS CONSULTING</p>
        <div className="tagline-flex">
        <h2>Our offices</h2>
        <p className="description">
          Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non
          rhoncus lobortis id neque. Sed lorem ut nulla tortor sit eget felis.
          Integer malesuada cu...
        </p>
        </div>
      </div>
      <div className="offices-grid container">
        {offices.map(({ id, title, address, email, phone, img }) => (
          <div key={id} className="office-card">
            <div className="office-image">
              <img src={img} alt={title} />
            </div>
            <div className="office-info">
              <h3>{title}</h3>
              <p className="address">{address}</p>
              <p className="email">{email}</p>
              <p className="phone">{phone}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurOffice;
