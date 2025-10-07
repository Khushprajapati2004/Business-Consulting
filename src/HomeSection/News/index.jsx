import React from "react";
import "./News.scss";
import BlurImg from '../../assets/blur.png';

const newsData = [
  {
    id: 1,
    date: "25.01.24",
    category: "Business consulting",
    title: "Building business agility begins with culture",
    image: BlurImg,
    link: "#",
  },
  {
    id: 2,
    date: "25.01.24",
    category: "Business consulting",
    title: "Strategies to protect your profits",
    image: BlurImg,
    link: "#",
  },
  {
    id: 3,
    date: "25.01.24",
    category: "Business consulting",
    title: "We Bring Flexibility & Cost Efficiency",
    image: BlurImg,
    link: "#",
  },
];

const News = () => {
  return (
    <div className="news-section">
    <section className=" news-sect container">
      <div className="section-header">
        <p className="subtitle">BUSINESS CONSULTING</p>
        <h2 className="title">Latest news</h2>
      </div>

      <div className="news-grid">
        {newsData.map((item) => (
          <div key={item.id} className="news-card">
            <img src={item.image} alt={item.title} />
            <div className="news-content">
              <p className="news-meta">
                {item.date} / {item.category}
              </p>
              <h3 className="news-title">{item.title}</h3>
              <a href={item.link} className="read-more">
                Read more →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
};

export default News;
