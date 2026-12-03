
import {
  ArrowUpRight,
  Download,
  Code2,
  Server,
  Layers,
  Database,
  Terminal,
  Table2,
  ExternalLink,
} from "lucide-react";

const techStack = [
  { name: "React.js", icon: Code2 },
  { name: "Node.js", icon: Server },
  { name: "Express.js", icon: Layers },
  { name: "MongoDB", icon: Database },
  { name: "Python", icon: Terminal },
  { name: "SQL", icon: Table2 },
];

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">B.TECH CSIT STUDENT · 2023–2027</p>

        <p className="hero-intro-label">HELLO, I'M</p>

        <h1 className="hero-heading">
          Deeva Jain<span>.</span>
        </h1>

        <h2 className="hero-subheading">
          Full-Stack Developer
          <br />
          <span>& Data Analyst</span>
        </h2>

        <p className="hero-description">
          I build practical web applications and transform
          data into meaningful insights. Passionate about
          solving real-world problems through technology,
          development and analytics.
        </p>

        <div className="hero-status">
          <span className="status-dot"></span>
          Open to Full-Stack & Data Analyst Roles
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/Deeva2601"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <ExternalLink size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/deeva-jain-689337332/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <ExternalLink size={18} />
          </a>
        </div>

        <div className="hero-tech-stack">
          {techStack.map(({ name, icon: Icon }) => (
            <span className="tech-pill" key={name}>
              <Icon size={16} />
              {name}
            </span>
          ))}
        </div>

        <div className="hero-actions">
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={17} />
          </a>

          <a href="#contact" className="secondary-button">
            Let's Connect
          </a>
        </div>

        <div className="hero-resume-links">
          <span className="resume-heading">DOWNLOAD RESUME</span>

          <div className="resume-options">
            <a
              href="/Deeva_Jain_SDE_Resume.pdf "
              download="Deeva_Jain_SDE_Resume.pdf"
              className="resume-button"
            >
              <Download size={16} />
              SDE Resume
            </a>

            <a
              href="/Deeva_Jain_Data_Analyst_Resume.pdf"
              
              download="Deeva_Jain_Data_Analyst_Resume.pdf"
              className="resume-button"
            >
              <Download size={16} />
              Data Analyst Resume
            </a>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="photo-frame">
          <img
            src="/images/deeva.jpg"
            alt="Deeva Jain - Full Stack Developer and Data Analyst"
            className="profile-photo"
          />
        </div>

        <div className="hero-photo-caption">
          <span className="caption-dot"></span>
          <span>BUILDING · LEARNING · CREATING</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
