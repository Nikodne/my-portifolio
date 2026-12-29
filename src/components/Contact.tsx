export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-heading">
          <p>GET IN TOUCH</p>
          <h2>
            Contact
            {" "}
            <span>Me</span>
          </h2>
        </div>
        <div className="row g-4">
          <div className="col-lg-5">
            <h3>Let's Connect</h3>
            <p>
              Have a question, opportunity or project idea? Feel free to contact me. I
              would be happy to connect with you.
            </p>
            <div className="contact-item">
              <i className="bi bi-envelope"></i>
              <div>
                <h5>Email</h5>
                <a href="mailto:nikodimos673@gmail.com">nikodimos673@gmail.com</a>
              </div>
            </div>
            <div className="contact-item">
              <i className="bi bi-github"></i>
              <div>
                <h5>GitHub</h5>
                <a href="https://github.com/Nikodne" target="_blank" rel="noopener noreferrer">
                  github.com/Nikodne
                </a>
              </div>
            </div>
            <div className="contact-item">
              <i className="bi bi-telegram"></i>
              <div>
                <h5>Telegram</h5>
                <a href="https://t.me/bonnechance19" target="_blank" rel="noopener noreferrer">
                  t.me/bonnechance19
                </a>
              </div>
            </div>
            <div className="contact-item">
              <i className="bi bi-linkedin"></i>
              <div>
                <h5>LinkedIn</h5>
                <a
                  href="https://www.linkedin.com/in/nikodimos-getabalew-69a54b406"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  My LinkedIn Profile
                </a>
              </div>
            </div>
            <div className="contact-item">
              <i className="bi bi-geo-alt"></i>
              <div>
                <h5>Location</h5>
                <p>Addis Abeba, Ethiopia</p>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="contact-box">
              <h3>Let's Talk About Your Ideas</h3>
              <p>
                Interested in collaborating, discussing technology or working on a
                project? Reach out to me through any of my social media accounts.
              </p>
              <div className="contact-buttons">
                <a href="mailto:nikodimos673@gmail.com" className="btn btn-primary">
                  <i className="bi bi-envelope"></i>
                  {" Email Me"}
                </a>
                {" "}
                <a
                  href="https://t.me/bonnechance19"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  <i className="bi bi-telegram"></i>
                  {" Telegram"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}