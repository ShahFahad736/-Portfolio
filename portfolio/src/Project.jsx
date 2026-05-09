import React from 'react';
import './Project.css';

const Projects = () => {
  const myProjects = [
    {
    
      name: "My Calculator",
      tech: "HTML, CSS , JavaScript",
      desc: "Ek complete Calculator system."
    },
    {
      
      name: "Portfolio Website",
      tech: "React, CSS ",
      desc: "Mera personal portfolio jisme animations hain."
    },
    {
    
      name: "Portfolio Project",
      tech: "HTML, CSS,JavaScript",
      desc: "Portfolio Project "
    }
  ];

  return (
    <div className='Project' id="Projects">
  
      <h1 className='project-title'>My<span>Work</span></h1>
      
      <div className='project-card'>
        
             {myProjects.map((project,index) => (
                <div className='project-cards' key={project,index}>
                    <h3>{project.name}</h3>
                    <p><strong>Tech: </strong>{project.tech}</p>
                    <p>{project.desc}</p>
         </div>
        
        ))}
        </div>

    </div>
  );
};

export default Projects;
