import SectionTitle from "./SectionTitle"
import SkillBar from "./SkillBar"

function Skills(props) {
  const skills = [
    { name: "React",      level: 80 },
    { name: "JavaScript", level: 85 },
    { name: " CSS", level: 90 },
    { name: "HTML",   level: 95 },
    { name: "SqL",     level: 90 },
   
  ]
  return (
    <div ref={props.sectionRef} className="section">
      <SectionTitle title="My Skills"  />
      <div className="skills__wrapper">
        {skills.map(function(skill, index) {
          return <SkillBar key={skill.name} name={skill.name} level={skill.level} index={index} />
        })}
      </div>
    </div>
  )
}

export default Skills