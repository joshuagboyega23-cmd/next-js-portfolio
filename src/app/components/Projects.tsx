export default function Projects() {
  return (
    <section id="projects">
      <div className="section-container">

        <h2 className="section-title">
          Projects
        </h2>

        <div className="projects-grid">

          <div className="project-card">
            <h3>To-do List</h3>
            <img src="WhatsApp Image 2026-06-07 at 21.46.36.jpeg" alt="Dashboard App" />
            
            <p>
              Built with React and TypeScript.
            </p>
          </div>

          <div className="project-card">
            <h3>Construction Website</h3>
             <img src="WhatsApp Image 2026-06-07 at 21.46.07.jpeg" alt="Dashboard App" />
            <p>
              Responsive personal portfolio.
            </p>
          </div>

          <div className="project-card">
            <h3>Dashboard App</h3>
            <img src="WhatsApp Image 2026-06-07 at 21.46.36.jpeg" alt="Dashboard App" />
            <p>
              Analytics dashboard project.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}