function StatCard(props) {
  return (
    <div className="stat-card">
      <div className="stat-card__value">{props.value}</div>
      <div className="stat-card__label">{props.label}</div>
    </div>
  )
}

export default StatCard