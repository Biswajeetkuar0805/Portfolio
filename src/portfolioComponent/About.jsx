import SectionTitle from "./SectionTitle";
import StatCard from "./StatCard";

function About(props) {
  const stats = [
    { label: "Projects", value: "3+" },
    { label: "React Concepts", value: "10+" },
    { label: "Commits", value: "50+" },
    { label: "Chai", value: "∞" },
  ];
  return (
    <div ref={props.sectionRef} className="section section--alt">
      <SectionTitle title="About Me" />
      <div className="about__grid">
        <div className="about__text">
          <p>
            Hey! I'm <span className="about__highlight">Biswajeet kuar</span>, a
            frontend developer and CS student who loves building things with
            React.
          </p>
          <p>
            I've been learning{" "}
            <span className="about__highlight--purple">useState</span>,{" "}
            <span className="about__highlight--purple">useRef</span>, and{" "}
            <span className="about__highlight--purple">Props</span> — this
            portfolio itself is proof of that journey!
          </p>
          <p>
            When I'm not coding, I enjoy exploring new tech, playing games, or
            binge-watching documentaries.
          </p>
        </div>
        <div className="about__stats">
          {stats.map(function (stat) {
            return (
              <StatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default About;
