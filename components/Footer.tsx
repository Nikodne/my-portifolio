export default function Footer() {
  return (
    <footer>
      <div className="container">
        <h4>
          Nikodimos
          <span>.</span>
        </h4>
        <p>Software Engineering Student | Always Learning, Always Building.</p>
        <div className="footer-social">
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
        <p className="copyright">&copy; 2027 Nikodimos Getabalew. All Rights Reserved.</p>
      </div>
    </footer>
  );
}