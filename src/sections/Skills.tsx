import React from "react";
import "./Skills.css";

const Skills: React.FC = () => {
  const technicalSkills = [
    { name: "React Native", level: 90 },
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "TypeScript", level: 85 },
    { name: "React.js", level: 90 },
    { name: "Flutter Flow", level: 80 },
    { name: "HTML5/CSS3", level: 95 },
    { name: "SASS/Tailwind CSS", level: 90 },
    { name: "REST API", level: 85 },
    { name: "Git/GitHub", level: 90 },
    { name: "Mobile App Development", level: 95 },
  ];

  const softSkills = [
    "Problem-solving",
    "Team Collaboration",
    "Communication",
    "Time Management",
    "Agile Development",
    "Code Review",
    "Mentoring",
    "Project Management",
  ];

  const techStack = {
    Frameworks: ["React Native", "Expo", "React.js"],
    Programming: ["JavaScript (ES6+)", "TypeScript", "Python"],
    "Version Control": ["Git", "GitHub", "GitLab"],
    "UI/UX": ["Responsive Design", "Material Design", "NativeBase"],
    "Mobile Features": [
      "Deep-linking",
      "Push Notifications",
      "Google Maps",
      "Payment Gateway",
    ],
    Deployment: ["Play Store", "App Store", "Firebase"],
  };

  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Skills & Expertise</h2>
          <p className="section-subtitle">
            Technical skills and professional capabilities
          </p>
        </div>

        <div className="skills-content">
          <div className="technical-skills">
            <h3>Technical Skills</h3>
            <div className="skills-grid">
              {technicalSkills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-progress"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-skills">
            <h3>Soft Skills</h3>
            <div className="soft-skills-grid">
              {softSkills.map((skill, index) => (
                <div key={index} className="soft-skill-tag">
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="tech-stack">
            <h3>Tech Stack</h3>
            <div className="tech-stack-grid">
              {Object.entries(techStack).map(([category, technologies]) => (
                <div key={category} className="tech-category">
                  <h4>{category}</h4>
                  <div className="tech-items">
                    {technologies.map((tech, index) => (
                      <span key={index} className="tech-item">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
