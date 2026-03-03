import NavLink from "./NavLink"

function Navbar(props) {
  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"]
  return (
    <nav className="nav">
      <button className="nav__logo" onClick={() => props.scrollTo("Home")}>
        Biswajeet 
      </button>
      <ul className="nav__links">
        {navLinks.map(function(link) {
          return (
            <NavLink
              key={link}
              label={link}
              isActive={props.activeSection === link}
              scrollTo={props.scrollTo}
            />
          )
        })}
      </ul>
    </nav>
  )
}

export default Navbar