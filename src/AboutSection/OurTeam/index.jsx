import React from "react";
import "./OurTeam.scss";
import Img1 from "../../assets/About/img1.png"
import Img2 from "../../assets/About/img2.png"
import Img3 from "../../assets/About/img3.png"
import Img4 from "../../assets/About/img4.png"



// Sample data
const teamMembers = [
  {
    id: 1,
    name: "Ryder Malone",
    role: "Global Interactions Agent",
    img: Img1,
  },
  {
    id: 2,
    name: "Allyson Blair",
    role: "Investor Response Assistant",
    img: Img2,
  },
  {
    id: 3,
    name: "Jackson Mahoney",
    role: "Chief Factors Coordinator",
    img: Img3,
  },
  {
    id: 4,
    name: "Kara Hawkins",
    role: "Product Quality Strategist",
    img: Img4,
  },
  {
    id: 5,
    name: "Valeria Bolton",
    role: "Global Interactions Agent",
    img: Img4,
  },
  {
    id: 6,
    name: "Johnathon Crosby",
    role: "Investor Response Assistant",
    img: Img3,
  },
  {
    id: 7,
    name: "Derick Fry",
    role: "Product Quality Strategist",
    img: Img2,
  },
  {
    id: 8,
    name: "Erick Taylor",
    role: "Chief Factors Coordinator",
    img: Img1,
  },
];

const OurTeam = () => {
  return (
    <section className="team-section font-albert">
      <div className="container ourteam">
        <p className="section-tag">BUSINESS CONSULTING</p>
        <h2 className="section-title">Our team of experts</h2>

        <div className="team-grid">
          {teamMembers.map((member) => (
            <div className="team-card" key={member.id}>
              <div className="image-wrapper">
                <img src={member.img} alt={member.name} />
              </div>
              <div className="info">
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
