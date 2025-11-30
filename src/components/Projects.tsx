import React from "react"
import "./Projects.css"
import project1 from "../assets/project1.png"
import project2 from "../assets/project2.png"

const Projects: React.FC = () => {
  const projects = [
    {
      title: "Healthy Guy Food Delivery Service",
      description:
        "A web app created in CS 340 for ordering healthy foods. Technologies used: NodeJS, Express, Javascript, MySQL" ,
      imageUrl: project1,
    },
    {
      title: "Burger Hunt",
      description:
        "A 2D Scroller game. Technologies used: Python, Pygame.",
      imageUrl: project2,
    }
  

  ]

  return (
    <section id="projects" className="projects">
      <div className="projects-content">
        <h2>Projects and Coursework</h2>
        <div className="project-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <img src={project.imageUrl} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects