import { useState } from "react"

function ProjectCard(props) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      className={hovered ? "project-card project-card--hovered" : "project-card"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="project-card__emoji">{props.emoji}</div>
      <h3 className="project-card__title">{props.title}</h3>
      <p className="project-card__desc">{props.desc}</p>
      <div className="project-card__tags">
        {props.tags.map(function(tag) {
          return <span key={tag} className="tag">{tag}</span>
        })}
      </div>
    </div>
  )
}

export default ProjectCard