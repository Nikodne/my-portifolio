export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>
            About
            {" "}
            <span>Me</span>
          </h2>
        </div>
        <div className="row align-items-center">
          <div className="col-lg-7">
            <h3>I'm a Software Engineering Student</h3>
            <p>
              My name is Nikodimos Getabalew. I'm currently a third-year Software
              Engineering student at Jimma University.
            </p>
            <p>
              I am interested in software development, web technologies, problem-solving
              and cybersecurity. I believe that learning by doing is one of the best ways
              to improve my technical skills.
            </p>
            <p>
              Through academic and personal projects, I am continuously developing my
              programming knowledge and practical experience.
            </p>
            <a
              href="https://github.com/Nikodne"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <i className="bi bi-github"></i>
              {" Explore My GitHub"}
            </a>
          </div>
          <div className="col-lg-5">
            <div className="about-card">
              <div className="info-item">
                <i className="bi bi-mortarboard"></i>
                <div>
                  <h5>Education</h5>
                  <p>Jimma University</p>
                </div>
              </div>
              <div className="info-item">
                <i className="bi bi-code-slash"></i>
                <div>
                  <h5>Department</h5>
                  <p>Software Engineering</p>
                </div>
              </div>
              <div className="info-item">
                <i className="bi bi-calendar"></i>
                <div>
                  <h5>Academic Level</h5>
                  <p>Third Year</p>
                </div>
              </div>
              <div className="info-item">
                <i className="bi bi-geo-alt"></i>
                <div>
                  <h5>Location</h5>
                  <p>Addis Abeba, Ethiopia</p>
                </div>
              </div>
              <div className="info-item">
                <i className="bi bi-envelope"></i>
                <div>
                  <h5>Email</h5>
                  <p>nikodimos673@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}