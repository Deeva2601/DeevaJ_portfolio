
const WhatIDo = () => {
  return (
    <section className="what-i-do" id="what-i-do">
      <div className="what-container">
        <p className="section-tag">MY CAREER INTERESTS</p>

        <h2>
          What I <span>Do.</span>
        </h2>

        <div className="what-grid">
          <div className="what-card">
            <span className="what-number">01</span>
            <h3>Software Development</h3>
            <p>
              I enjoy building web applications and
              developing practical solutions using
              modern frontend and backend technologies.
            </p>
            <div className="what-tags">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
            </div>
          </div>

          <div className="what-card">
            <span className="what-number">02</span>
            <h3>Data Analytics</h3>
            <p>
              I enjoy working with data, identifying
              patterns, creating visualizations, and
              turning information into useful insights.
            </p>
            <div className="what-tags">
              <span>Python</span>
              <span>SQL</span>
              <span>Excel</span>
              <span>Power BI</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhatIDo;
