export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <p className="welcome">WELCOME TO MY PORTFOLIO</p>
            <h1>
              Hi, I'm
              {" "}
              <span>Nikodimos Getabalew</span>
            </h1>
            <h2>Software Engineering Student</h2>
            <p className="hero-description">
              I'm a third-year Software Engineering student at Jimma University,
              passionate about programming, web development, technology and cybersecurity.
              I enjoy learning new skills and building projects that solve real-world
              problems.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">View My Work</a>
              {" "}
              <a href="#contact" className="btn btn-outline-light">Contact Me</a>
              {" "}
              <a href="/files/Nikodimos_Getabalew-cv.pdf" className="btn btn-cv" download>
                <i className="bi bi-download"></i>
                Download cv
              </a>
            </div>
            <div className="social-links">
              <a
                href="https://github.com/Nikodne"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="bi bi-github"></i>
              </a>
              {" "}
              <a
                href="https://t.me/bonnechance19"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
              >
                <i className="bi bi-telegram"></i>
              </a>
              {" "}
              <a
                href="https://www.linkedin.com/in/nikodimos-getabalew-69a54b406"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              {" "}
              <a href="mailto:nikodimos673@gmail.com" aria-label="Email">
                <i className="bi bi-envelope"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="profile-container">
              <div className="profile-image">
                <img src="/images/profile.jpg" alt="Nikodimos Getabalew" />
              </div>
              <div className="profile-caption">
                <h4>Nikodimos Getabalew</h4>
                <p>Software Engineering Student</p>
                <span>
                  <i className="bi bi-geo-alt"></i>
                  {" Addis Abeba, Ethiopia"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}