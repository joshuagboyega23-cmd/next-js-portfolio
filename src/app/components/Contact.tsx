export default function Contact() {
  return (
    <section id="contact">
      <div className="section-container">

        <h2 className="section-title">
          Contact Me
        </h2>

        <p>
          Let's work together on your next project.
        </p>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <textarea
            placeholder="Message"
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>
    </section>
  );
}