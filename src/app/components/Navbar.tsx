"use client";

export default function Navbar() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <h1 className="logo">
          Joshua <span>Gboyega</span>
        </h1>

        <ul className="nav-links">

          <li onClick={() => scrollToSection("home")}>
            Home
          </li>

          <li onClick={() => scrollToSection("about")}>
            About
          </li>

          <li onClick={() => scrollToSection("skills")}>
            Skills
          </li>

          <li onClick={() => scrollToSection("projects")}>
            Projects
          </li>

          <li onClick={() => scrollToSection("contact")}>
            Contact
          </li>

        </ul>

        <button className="hire-btn">
          Hire Me
        </button>

      </div>
    </nav>
  );
}