function RoleDisplay(props) {
  return (
    <div className="hero__role-wrap">
      <span className="hero__role">{props.role}</span>
      <button className="hero__role-btn" onClick={props.onNext}>↻</button>
    </div>
  )
}

export default RoleDisplay