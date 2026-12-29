export default function Navbar() {
  return (
    <nav className="navbar fixed-top">
      <div className="container">
        <a href="#home" className="navbar-brand">
          NG
          <span>.</span>
        </a>
        {" "}
        <input type="checkbox" id="menu-toggle" />
        {" "}
        <label htmlFor="menu-toggle" className="menu-icon">
          <i className="bi bi-list"></i>
        </label>
        <ul className="nav-links">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}