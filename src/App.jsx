import { useState, useRef } from "react"
import Navbar from "./portfolioComponent/Navbar"
import Hero from "./portfolioComponent/Hero"
import About from "./portfolioComponent/About"
import Skills from "./portfolioComponent/Skills"
import Projects from "./portfolioComponent/Projects"
import Contact from "./portfolioComponent/Contact"
import './portfolio.css'

function App() {

  const [activeSection, setActiveSection] = useState("Home")

  const homeRef     = useRef(null)
  const aboutRef    = useRef(null)
  const skillsRef   = useRef(null)
  const projectsRef = useRef(null)
  const contactRef  = useRef(null)

  function scrollTo(section) {
    if (section === "Home")     homeRef.current.scrollIntoView({ behavior: "smooth" })
    if (section === "About")    aboutRef.current.scrollIntoView({ behavior: "smooth" })
    if (section === "Skills")   skillsRef.current.scrollIntoView({ behavior: "smooth" })
    if (section === "Projects") projectsRef.current.scrollIntoView({ behavior: "smooth" })
    if (section === "Contact")  contactRef.current.scrollIntoView({ behavior: "smooth" })
    setActiveSection(section)
  }

  return (
    <div>
      <Navbar   activeSection={activeSection} scrollTo={scrollTo} />
      <Hero     sectionRef={homeRef}     scrollTo={scrollTo} />
      <About    sectionRef={aboutRef} />
      <Skills   sectionRef={skillsRef} />
      <Projects sectionRef={projectsRef} />
      <Contact  sectionRef={contactRef} />
      <footer className="footer">
        Designed & Built by <span className="footer__accent">Biswajeet Kuar</span> • Made with React ⚛️
      </footer>
    </div>
  )
}

export default App