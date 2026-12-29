export default function Interests() {
  return (
    <section className="section skills-section">
      <div className="container">
        <div className="section-heading">
          <p>MY INTERESTS</p>
          <h2>
            What I
            {" "}
            <span>Focus On</span>
          </h2>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="service-card">
              <i className="bi bi-code-slash"></i>
              <h3>Web Development</h3>
              <p>Creating structured and responsive websites using HTML, CSS, Bootstrap, JavaScript, Reacts and PHP.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="service-card">
              <i className="bi bi-laptop"></i>
              <h3>Software Development</h3>
              <p>
                Learning programming concepts and building software solutions using C++
                and Python.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="service-card">
              <i className="bi bi-shield-lock"></i>
              <h3>Cybersecurity</h3>
              <p>
                Exploring Linux, cybersecurity fundamentals and practical security
                challenges.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}