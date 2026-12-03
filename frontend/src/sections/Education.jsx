
const Education = () => {
  const educationData = [
    {
      year: "2023 – 2027",
      degree: "Bachelor of Technology",
      field: "Computer Science & Information Technology",
      institution: "Acropolis Institute of Technology & Research, Indore",
      university: "Affiliated to RGPV, Bhopal",
      score: "CGPA: 8.29",
    },
    {
      year: "2023",
      degree: "Class XII",
      field: "Higher Secondary Education",
      institution: "Model S.S. School, Bhind",
      university: "CBSE Board",
      score: "Percentage: 79.6%",
    },
    {
      year: "2021",
      degree: "Class X",
      field: "Secondary Education",
      institution: "Model S.S. School, Bhind",
      university: "CBSE Board",
      score: "Percentage: 91.4%",
    },
  ];

  return (
    <section className="education" id="education">
      <div className="education-container">
        <p className="section-tag">MY ACADEMIC JOURNEY</p>

        <h2>
          Education & <span>Qualification.</span>
        </h2>

        <div className="education-list">
          {educationData.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-left">
                <span className="education-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <p>{item.field}</p>
              </div>

              <div className="education-right">
                <h3>{item.institution}</h3>
                <p>{item.university}</p>
                <span className="education-score">{item.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
