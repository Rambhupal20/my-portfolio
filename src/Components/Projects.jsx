import React from 'react';
import './Projects.css';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projectsData = [
    {
      title: "Prabha Fashion",
      description: "A premium e-commerce platform for fashion, featuring a modern UI, category-based filtering, and a seamless shopping experience.",
      tech: ["React.js", "CSS3", "Responsive Design"],
      link: "http://prabhafashions1.netlify.app/",
      github: "https://github.com/Rambhupal20" // Replace with your GitHub repo link
    },
    {
      title: "Restaurant Pro Dashboard",
      description: "A comprehensive restaurant management dashboard for tracking orders, menu items, and sales performance with a modern UI.",
      tech: ["React.js", "HTML5", "CSS Grid"],
      link: "https://restaurant-pro-alpha.vercel.app/",
      github: "https://github.com/Rambhupal20"
    },
    {
      title: "To-Do List App",
      description: "A productivity tool featuring task persistence, confirmation alerts for deletions, and status tracking.",
      tech: ["JavaScript", "HTML5", "CSS3"],
      link: "https://todo-list-six-tau-96.vercel.app/",
      github: "https://github.com/Rambhupal20"
    },
    {
      title: "Guess The Number",
      description: "An interactive game with custom animations (paper blast effect) and score tracking logic.",
      tech: ["JavaScript", "CSS3", "DOM Manipulation"],
      link: "#",
      github: "https://github.com/Rambhupal20"
    }
  ];

  return (
    <section className="projects-section">
      <h2 className="projects-heading">My Projects</h2>
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech-stack">
                {project.tech.map((t, i) => (
                  <span key={i} className="tech-badge">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} className="proj-btn github" target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>
                <a href={project.link} className="proj-btn demo" target="_blank" rel="noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;