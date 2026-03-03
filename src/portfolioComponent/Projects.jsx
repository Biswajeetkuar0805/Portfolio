import SectionTitle from "./SectionTitle"
import ProjectCard from "./ProjectCard"

function Projects(props) {
  const projects = [
    { title: "Weather App",    desc: "A real-time weather dashboard built with React and OpenWeather API.", tags: ["React", "API", "CSS"],             emoji: "🌦️" },
    { title: "Todo App",       desc: "A sleek todo manager using useState and local storage persistence.",  tags: ["React", "useState", "localStorage"], emoji: "✅" },
    { title: "Portfolio Site", desc: "This very portfolio — dark, minimal, and built with React.",         tags: ["React", "useRef", "Props"],          emoji: "🖥️" },
  ]
  return (
    <div ref={props.sectionRef} className="section section--alt">
      <SectionTitle title="Projects"  />
      <div className="projects__grid">
        {projects.map(function(project) {
          return <ProjectCard key={project.title} title={project.title} desc={project.desc} tags={project.tags} emoji={project.emoji} />
        })}
      </div>
    </div>
  )
}

export default Projects