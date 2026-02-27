import React from 'react';
import { 
  FaHtml5, FaCss3Alt, FaPython, FaReact, FaNodeJs, FaJsSquare 
} from 'react-icons/fa';
import { DiSqllite } from 'react-icons/di';
import './Skills.css';

const Skills = () => {
  const skillsData = [
    { name: "HTML", icon: <FaHtml5 />, color: "#E34F26" },
    { name: "CSS", icon: <FaCss3Alt />, color: "#1572B6" },
    { name: "Python", icon: <FaPython />, color: "#3776AB" },
    { name: "SQLite", icon: <DiSqllite />, color: "#04608b" },
    { name: "JavaScript", icon: <FaJsSquare />, color: "#F7DF1E" },
    { name: "ReactJS", icon: <FaReact />, color: "#61DAFB" },
    { name: "NodeJS", icon: <FaNodeJs />, color: "#339933" },
  ];

  return (
    <section className="skills-section">
      <h2 className="skills-heading">My Technical Skills</h2>
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div className="skill-card" key={index} style={{ '--hover-color': skill.color }}>
            <div className="skill-icon" style={{ color: skill.color }}>
              {skill.icon}
            </div>
            <span className="skill-name">{skill.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;