
const Navbar = () => {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        Deeva<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#certificates">Certificates</a>
        <a href="#contact">Contact</a>
      </div>

      <a href="#contact" className="nav-button">
        Hire Me ↗
      </a>
    </nav>
  );
};

export default Navbar;
