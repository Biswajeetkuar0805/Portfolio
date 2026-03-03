function SocialButton(props) {
  return (
    <button className="btn--ghost">
      {props.icon} {props.label}
    </button>
  )
}

export default SocialButton