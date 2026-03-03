import { useState } from "react"
import RoleDisplay from "./RoleDisplay"

function Hero(props) {
  const roles = ["Frontend Developer", "Problem Solver"]
  const [roleIndex, setRoleIndex] = useState(0)

  function handleNext() {
    if (roleIndex + 1 === roles.length) {
      setRoleIndex(0)
    } else {
      setRoleIndex(roleIndex + 1)
    }
  }

  return (
    <div ref={props.sectionRef} className="section hero">
      <div className="hero__bg-grid" />
        <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">👋 Hello, I'm</p>
          <h1 className="hero__name">Biswajeet Kuar</h1>
          <RoleDisplay role={roles[roleIndex]} onNext={handleNext} />
          <p className="hero__bio">
            A passionate React developer crafting beautiful, interactive web
            experiences. Currently learning and building with modern JavaScript
            and React hooks.
          </p> 
          <div className="hero__cta-group">
            <button className="btn btn--outline-accent" onClick={() => props.scrollTo("Projects")}>
              View Projects →
            </button>
            <button className="btn btn--outline-purple" onClick={() => props.scrollTo("Contact")}>
              Contact Me
            </button>
          </div>
        </div>
       <div className="hero__image-wrap">
  <div className="hero__ring" />
  <div className="hero__image-box">
    <img
      src="/myImage.png"
      alt="Your Name"
      className="hero__image"
    />
  </div>
</div>
</div>
    </div>
  )
}

export default Hero