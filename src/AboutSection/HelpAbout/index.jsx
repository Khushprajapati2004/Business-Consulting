import React from "react";
import "./HelpAbout.scss";
import Icon1 from "../../assets/About/icon1.svg";
import Icon2 from "../../assets/About/icon2.svg";
import Icon3 from "../../assets/About/icon3.svg";

const data = [
  {
    id: 1,
    icon: Icon1,
    title: "What we do",
    description:
      "Suscipit feugiat purus ac nunc amet. Id pulvinar arcu nibh orci non rhoncus lobortis. Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur vel interdum leo justo at ultricies.",
  },
  {
    id: 2,
    icon: Icon2,
    title: "How we work",
    description:
      "Sed lorem ut nulla tortor sit eget felis. Integer malesuada curabitur vel interdum leo justo at ultricies. Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam.",
  },
  {
    id: 3,
    icon: Icon3,
    title: "Where we work",
    description:
      "Sit aliquet tempus elementum ac nibh lorem nulla morbi nullam. Tincidunt massa amet sagittis aliquam turpis volutpat. Vitae aliquam malesuada varius felis.",
  },
];

const HelpAbout = () => {
  return (
    <section className="business-section font-albert">
      {/* Top Heading */}
      <div className="header container">
        <p className="tagline">BUSINESS CONSULTING</p>
        <h2>Helping your business build and grow</h2>
      </div>

      {/* Cards */}
      <div className="grid-cards container">
        {data.map((item) => (
          <div className="card" key={item.id}>
            <div className="icon">
              <img src={item.icon} alt={item.title} />
            </div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HelpAbout;
