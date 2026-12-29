export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>
            Featured
            {" "}
            <span>Projects</span>
          </h2>
        </div>
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6">
            <div className="project-card">
              <div className="project-icon">
                <i className="bi bi-globe"></i>
              </div>
              <h3>Visit Ethiopia</h3>
              <p className="project-type">Web Development | HTML &amp; CSS</p>
              <p>
                A tourism website project designed to introduce Ethiopia's beautiful
                destinations, culture, historical places and tourist attractions through a
                responsive web interface.
              </p>
              <div className="project-tags">
                <span>HTML</span>
                {" "}
                <span>CSS</span>
                {" "}
                <span>Responsive Design</span>
              </div>
              <a
                href="https://github.com/Nikodne/visit-Ethiopia1"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                {" "}
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="project-card">
              <div className="project-icon">
                <i className="bi bi-terminal"></i>
              </div>
              <h3>Linux Tasks</h3>
              <p className="project-type">Linux | Command Line | GitHub</p>
              <p>
                A practical Linux assignment focused on working with files and
                directories, combining file contents, managing permissions and
                understanding basic Linux commands.
              </p>
              <div className="project-tags">
                <span>Linux</span>
                {" "}
                <span>Bash Commands</span>
                {" "}
                <span>Git</span>
              </div>
              <a
                href="https://github.com/Nikodne/Linux-task"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                {" "}
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="project-card">
              <div className="project-icon">
                <i className="bi bi-filetype-py"></i>
              </div>
              <h3>Hi-Tech Boot Camp</h3>
              <p className="project-type">Python | Programming Practice</p>
              <p>
                Python exercises from a boot camp, including small games, calculators,
                a password generator and Reeborg's World challenges.
              </p>
              <div className="project-tags">
                <span>Python</span>
                {" "}
                <span>Problem Solving</span>
                {" "}
                <span>Git</span>
              </div>
              <a
                href="https://github.com/Nikodne/HI-Tech-boot-Camp"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                {" "}
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="project-card">
              <div className="project-icon">
                <i className="bi bi-people"></i>
              </div>
              <h3>Students API Project</h3>
              <p className="project-type">Web Development | JavaScript</p>
              <p>
                A student management page that loads student data from a public API,
                shows the total number of students and lets you search them by name.
              </p>
              <div className="project-tags">
                <span>HTML</span>
                {" "}
                <span>CSS</span>
                {" "}
                <span>JavaScript</span>
                {" "}
                <span className="project-tag">Fetch API</span>
              </div>
              <a
                href="https://github.com/Nikodne/Students-API--project"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                {" "}
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="project-card">
              <div className="project-icon">
                <i className="bi bi-box-seam"></i>
              </div>
              <h3>Supermarket Inventory System</h3>
              <p className="project-type">Team Project | PHP &amp; SQL</p>
              <p>
                A team-built supermarket inventory system with login, manager and
                storekeeper dashboards, item and user management and low-stock alerts.
              </p>
              <div className="project-tags">
                <span>PHP</span>
                {" "}
                <span>SQL</span>
                {" "}
                <span>JavaScript</span>
                {" "}
                <span>Teamwork</span>
              </div>
              <a
                href="https://github.com/bilisomsa-ahmed/supermarket-Inventory-Management-system"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                View Project
                {" "}
                <i className="bi bi-arrow-up-right"></i>
              </a>
            </div>
          </div>
        </div>
        <div className="github-more">
          <a
            href="https://github.com/Nikodne"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-light"
          >
            <i className="bi bi-github"></i>
            {" More on GitHub"}
          </a>
        </div>
      </div>
    </section>
  );
}