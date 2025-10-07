import React from "react";
import "./LatestProject.scss";
import BlurImg from '../../../assets/blur.png';

const projects = [
  {
    id: 1,
    image: BlurImg,
    title: "Building business agility begins with culture",
    description:
      "Fringilla lacus eu porta neque turpis mauris nisi. Enim sed placerat aliquam lectus elit",
  },
  {
    id: 2,
    image: BlurImg,
    title: "Building business agility begins with culture",
    description:
      "Libero lectus viverra bibendum pellentesque rhoncus donec fermentum arcu ut",
  },
];

const LatestProjects = () => {
  return (
    <section className="latest-projects-section">
      {/* Top Text */}
      <div className="text-header container">
        <p className="tagline">BUSINESS CONSULTING</p>
        <h2>Latest projects</h2>
      </div>

      {/* Grid Cards */}
      <div className="projects-grid container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="image-wrapper">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="card-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default LatestProjects;
