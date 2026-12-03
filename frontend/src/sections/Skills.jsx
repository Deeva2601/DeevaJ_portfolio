
const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C++", "JavaScript", "Python"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "React.js"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database & Tools",
      skills: ["MongoDB", "MySQL", "Git & GitHub"],
    },
    {
      title: "Data Analytics",
      skills: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Excel",
        "Power BI",
        "SQL",
        "Data Cleaning",
        "Data Visualization",
      ],
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="section-tag">MY TECHNICAL EXPERTISE</p>

        <h2>
          Skills & <span>Technologies.</span>
        </h2>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div className="skills-card" key={index}>
              <h3>{category.title}</h3>

              <div className="skills-list">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
