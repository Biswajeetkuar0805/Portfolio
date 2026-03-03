function SectionTitle(props) {
  return (
    <div className="section-title">
      <p className="section-title__sub">{props.subtitle}</p>
      <h2 className="section-title__main">{props.title}</h2>
      <div className="section-title__bar" />
    </div>
  )
}

export default SectionTitle