export default function Hero() {
  return (
    <section id="home">
      <div className="hero-container">

        <div className="hero-text">

          <h1>
            Hi, I'm <span>Joshua</span>
          </h1>

          <span className="hero-badge">
            I'M A WEB DEVELOPER
          </span>
          
          <h2>
            Frontend Developer, UI/UX Designer &
            Graphic Designer
          </h2>

          <p>
            I create modern, responsive and
            user-friendly digital experiences
            using React, Next.js, TypeScript and
            contemporary design principles.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              View My Work
            </button>

            <button className="secondary-btn">
              Download CV
            </button>

          </div>

        </div>

        <div className="hero-image">

          <div className="image-glow"></div>

          <img
            src="IMG_9044 (1).PNG"
            alt="Joshua"
          />

        </div>

      </div>
    </section>
  );
}