
import { useState } from "react";

const projects = [
  {
    title: "MediCare",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A healthcare platform for doctor appointments, pharmacy access, lab bookings and patient health management.",
    tags: ["React.js", "Next.js", "Node.js", "MongoDB"],
    demo: "https://doctor-appointment-pearl-six.vercel.app/",
    featured: true,
    preview: "MEDICARE",
    type: "healthcare",
    image: "/images/medicare.png",
  },
  {
    title: "Mini School ERP",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A school management application with admin, teacher, student and attendance management features.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    demo: "https://mini-school-erp.onrender.com/",
    github: "https://github.com/Deeva2601/Mini_School_ERP",
    featured: true,
    preview: "SCHOOL ERP",
    type: "school",
    image: "/images/mini-school-erp.png",
  },
  {
    title: "SalonPro – Business Elite",
    category: "WEB DEVELOPMENT",
    description:
      "A premium salon business website designed to present salon services and provide a smooth user experience.",
    tags: ["Web Development", "Frontend"],
    demo: "https://salonpro-business-elite-deeva.vercel.app/",
    preview: "SALONPRO",
    type: "salon",
    image: "/images/salonpro.png",
  },
  {
    title: "Laptop Price Prediction",
    category: "MACHINE LEARNING",
    description:
      "A web application that estimates laptop prices based on selected hardware specifications.",
    tags: ["Python", "Machine Learning", "Prediction"],
    demo: "https://laptop-price-prediction-8v88.onrender.com/",
    preview: "LAPTOP PRICE",
    type: "laptop",
    image: "/images/laptop-price.png",
  },
  {
    title: "Raivatedu – Courses Website",
    category: "WEB DEVELOPMENT",
    description:
      "An online courses website with course listings, search, categories and sorting features.",
    tags: ["Next.js", "Web Development"],
    demo: "https://meru-technosoft-project.vercel.app/courses",
    preview: "RAIVATEDU",
    type: "education",
    image: "/images/raivatedu.png",
  },
  {
    title: "Retail Sales Analysis",
    category: "DATA ANALYTICS",
    description:
      "Analyzed retail sales data to explore business trends and present useful insights.",
    tags: ["Excel", "Power BI", "Data Analysis"],
    preview: "RETAIL ANALYTICS",
    type: "analytics",
  },
  {
    title: "SAFE CROSS",
    category: "IOT / EMBEDDED SYSTEM",
    description:
      "An automatic railway crossing gate system using sensors and alert mechanisms to improve railway crossing safety.",
    tags: ["ESP32", "IR Sensor", "Embedded Systems"],
    preview: "SAFE CROSS",
    type: "iot",
  },
  {
    title: "Healthcare Billing Analysis",
    category: "DATA ANALYTICS",
    description:
      "An ongoing project focused on hospital billing patterns, possible overcharges and healthcare cost comparison.",
    tags: ["Python", "SQL", "Data Analysis"],
    status: "In Progress",
    preview: "HEALTHCARE ANALYSIS",
    type: "healthcare-data",
  },
];

const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <div className={`project-preview preview-${project.type}`}>
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.title} project screenshot`}
            className="project-image"
          />
        ) : (
          <>
            <span className="preview-brand">{project.preview}</span>
            <span className="preview-caption">
              {project.category}
            </span>

            <div className="preview-window">
              <span></span>
              <span></span>
              <span></span>
              <div className="preview-line"></div>
              <div className="preview-line short"></div>
            </div>
          </>
        )}
      </div>

      <div className="project-card-content">
        <span className="project-category">
          {project.category}
        </span>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        {project.status && (
          <span className="project-status">
            {project.status}
          </span>
        )}

        <div className="project-actions">
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="project-link primary-project-link"
            >
              Live Demo ↗
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [showAll, setShowAll] = useState(false);

  const featuredProjects = projects.filter(
    (project) => project.featured
  );

  const moreProjects = projects.filter(
    (project) => !project.featured
  );

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="section-tag">MY RECENT WORK</p>

        <h2>
          Featured <span>Projects.</span>
        </h2>

        <p className="projects-intro">
          A selection of my work in software development,
          web applications and data analytics.
        </p>

        <div className="projects-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
            />
          ))}
        </div>

        {showAll && (
          <div className="all-projects-section">
            <div className="more-projects-heading">
              <p className="section-tag">MORE OF MY WORK</p>
              <h3>More Projects.</h3>
            </div>

            <div className="projects-grid">
              {moreProjects.map((project) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                />
              ))}
            </div>
          </div>
        )}

        <div className="all-projects-link">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="view-projects-button"
          >
            {showAll
              ? "− View Less Projects"
              : "+ View All Projects"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
