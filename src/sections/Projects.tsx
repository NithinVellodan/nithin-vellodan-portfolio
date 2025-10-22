import React from "react";
import "./Projects.css";

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
}

const Projects: React.FC = () => {
  const projects: Project[] = [
    {
      id: "wisetalkies",
      title: "WiseTalkies",
      description: "An edutainment e-learning platform for lifestyle courses",
      image: "/src/assets/projects/wisetalkies.jpg",
      technologies: ["React Native", "Expo", "Firebase"],
      features: [
        "Course Management",
        "Video Streaming",
        "Progress Tracking",
        "User Authentication",
      ],
    },
    {
      id: "pettoplace",
      title: "PetToPlace",
      description:
        "Pet service app providing rental and purchase services for pets",
      image: "/src/assets/projects/pettoplace.jpg",
      technologies: ["React Native", "Node.js", "MongoDB"],
      features: [
        "Pet Listings",
        "Booking System",
        "Payment Integration",
        "User Reviews",
      ],
    },
    {
      id: "parentapp",
      title: "ParentApp",
      description:
        "Steyp's parent application for monitoring academic progress",
      image: "/src/assets/projects/parentapp.jpg",
      technologies: ["React Native", "Redux", "REST API"],
      features: [
        "Progress Tracking",
        "Notifications",
        "Academic Reports",
        "Communication",
      ],
    },
    {
      id: "dett",
      title: "Dett",
      description: "E-commerce platform for buying groceries",
      image: "/src/assets/projects/dett.jpg",
      technologies: ["React Native", "Express.js", "PostgreSQL"],
      features: [
        "Product Catalog",
        "Shopping Cart",
        "Payment Gateway",
        "Order Tracking",
      ],
    },
    {
      id: "whoyer",
      title: "Whoyer",
      description: "Social media analytical platform for brand and influencers",
      image: "/src/assets/projects/whoyer.jpg",
      technologies: ["React Native", "Python", "Data Analytics"],
      features: [
        "Analytics Dashboard",
        "Social Media Integration",
        "Report Generation",
        "Data Visualization",
      ],
    },
    {
      id: "snagx",
      title: "SnagX",
      description: "Snagging App for the Civil Construction",
      image: "/src/assets/projects/snagx.jpg",
      technologies: ["React Native", "Firebase", "Google Maps"],
      features: [
        "Issue Reporting",
        "Photo Documentation",
        "Location Tracking",
        "Team Collaboration",
      ],
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            A showcase of my recent work and achievements
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <div className="image-placeholder">
                  <div className="placeholder-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                    </svg>
                  </div>
                  <p>Add project screenshot</p>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {project.features.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-technologies">
                  <h4>Technologies Used:</h4>
                  <div className="tech-tags">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
