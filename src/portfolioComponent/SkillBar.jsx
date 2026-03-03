function SkillBar(props) {
  return (
    <div className="skill-bar">
      <div className="skill-bar__header">
        <span className="skill-bar__name">{props.name}</span>
        <span className="skill-bar__percent">{props.level}%</span>
      </div>
      <div className="skill-bar__track">
        <div
          className="skill-bar__fill"
          style={{
            "--skill-level": props.level + "%",
            animationDelay: props.index * 0.15 + "s",
          }}
        />
      </div>
    </div>
  )
}

export default SkillBar