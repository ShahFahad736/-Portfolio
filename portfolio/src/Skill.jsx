import React from 'react';
import './Skill.css'; // CSS file link

const Skill = () => {
  // Skills ka data
  const mySkills = ["React", "JavaScript", "HTML", "CSS",  "GitHub", "VS Code"];

  return (
    <section className="skills-section" id="Skills">
      <h2 className="skills-title">My <span>Skills</span></h2>
      <div className="skills-container">
        <ul className="skills-list">
          {mySkills.map((skill, index) => (
            <li key={index} className="skill-item">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skill;
