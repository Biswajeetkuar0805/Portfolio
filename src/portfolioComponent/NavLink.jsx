function NavLink(props) {
  return (
    <li>
      <button
        className={props.isActive ? "nav__link nav__link--active" : "nav__link"}
        onClick={() => props.scrollTo(props.label)}
      >
        {props.label}
      </button>
    </li>
  )
}

export default NavLink