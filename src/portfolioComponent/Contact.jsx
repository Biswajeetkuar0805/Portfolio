import { useState } from "react"
import SectionTitle from "./SectionTitle"
import SocialButton from "./SocialButton"

function Contact(props) {
  const socials = [
    { label: "GitHub",   icon: "⌨️" },
    { label: "LinkedIn", icon: "💼" },
    { label: "Email",    icon: "📧" },
  ]
  const [name,      setName]      = useState("")
  const [email,     setEmail]     = useState("")
  const [message,   setMessage]   = useState("")
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit() {
    if (name && email && message) {
      setSubmitted(true)
      setName("")
      setEmail("")
      setMessage("")
    }
  }

  return (
    <div ref={props.sectionRef} className="section">
      <SectionTitle title="Get In Touch"  />
      <div className="contact__wrapper">
        {submitted ? (
          <div className="contact__success">
            <div className="contact__success-icon">✅</div>
            <h3>Message Sent!</h3>
            <p>Thanks for reaching out. I'll get back to you soon.</p>
            <button className="btn--send-another" onClick={() => setSubmitted(false)}>Send Another</button>
          </div>
        ) : (
          <div className="contact__form">
            <input className="contact__input" type="text"  placeholder="Your Name"    value={name}    onChange={(e) => setName(e.target.value)} />
            <input className="contact__input" type="email" placeholder="Your Email"   value={email}   onChange={(e) => setEmail(e.target.value)} />
            <textarea className="contact__textarea" placeholder="Your Message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5} />
            <button className="btn btn--gradient" onClick={handleSubmit}>Send Message →</button>
          </div>
        )}
        <div className="contact__socials">
          {socials.map(function(social) {
            return <SocialButton key={social.label} label={social.label} icon={social.icon} />
          })}
        </div>
      </div>
    </div>
  )
}

export default Contact