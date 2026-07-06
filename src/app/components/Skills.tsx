export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Git",
    "GitHub",
  ];

  return (
    <section id="skills">
      <div className="skills-container">

        <h2 className="skills-title">
          Skills
        </h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div
              key={skill}
              className="skill-card"
            >
              {skill}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}