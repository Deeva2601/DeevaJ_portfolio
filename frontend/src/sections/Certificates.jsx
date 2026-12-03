
import { useEffect, useState } from "react";

const certificates = [
  {
    name: "Full Stack Developer Course",
    organization: "Simplilearn",
    date: "Refer to certificate",
    file: "full-stack-developer.pdf",
    description:
      "Completed training in full stack web development, covering the fundamentals of building web applications. This learning supports my understanding of frontend and backend development workflows.",
  },
  {
    name: "nRF Connect SDK Fundamentals",
    organization: "Nordic Semiconductor",
    date: "Refer to certificate",
    file: "nrf-connect-sdk.pdf",
    description:
      "Explored the fundamentals of Nordic Semiconductor's nRF Connect SDK and its development ecosystem. This adds exposure to embedded software development and connected-device technologies.",
  },
  {
    name: "Data Analysis with Python",
    organization: "IBM / Cognitive Class",
    date: "Refer to certificate",
    file: "data-analysis-cognitive-class.pdf",
    description:
      "Learned Python-based data analysis concepts and techniques for exploring and understanding datasets. Strengthened my foundation in using programming for data-driven problem solving.",
  },
  {
    name: "Data Analysis Using Python",
    organization: "IBM Skills Network",
    date: "2026",
    file: "ibm-data-analysis-python.pdf",
    description:
      "Developed practical knowledge of analyzing datasets using Python and its data analysis ecosystem. This supports my ability to clean, explore and interpret data for meaningful insights.",
  },
  {
    name: "Introduction to Business Intelligence",
    organization: "Infosys Springboard",
    date: "Refer to certificate",
    file: "business-intelligence.pdf",
    description:
      "Learned the fundamentals of Business Intelligence and how organizations use data to support informed decisions. This complements my interest in data analysis and business-focused insights.",
  },
  {
    name: "Power BI for Beginners",
    organization: "Simplilearn / Microsoft",
    date: "Refer to certificate",
    file: "power-bi-beginners.pdf",
    description:
      "Explored the fundamentals of Microsoft Power BI for data visualization and reporting. Gained an understanding of presenting data through interactive reports and dashboards.",
  },
  {
    name: "Database Management System – 67% Score",
    organization: "NPTEL / IIT Kharagpur",
    date: "Refer to certificate",
    file: "nptel-dbms.pdf",
    description:
      "Completed a structured course covering database management concepts, data organization and database fundamentals. Strengthened my understanding of how structured data is stored and managed.",
  },
  {
    name: "Introduction to Agent Skills",
    organization: "Anthropic",
    date: "Refer to certificate",
    file: "agent-skills.pdf",
    description:
      "Explored agent skills and how structured capabilities can help AI systems perform tasks. This adds to my understanding of emerging AI-assisted development workflows.",
  },
  {
    name: "Fundamentals of Deep Learning",
    organization: "NVIDIA",
    date: "Refer to certificate",
    file: "deep-learning.pdf",
    description:
      "Learned foundational concepts of deep learning and neural networks through NVIDIA's learning ecosystem. This builds my understanding of AI technologies and their practical applications.",
  },
  {
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    organization: "Oracle",
    date: "2025",
    file: "oracle-ai-foundations.pdf",
    description:
      "Validated foundational knowledge of artificial intelligence and Oracle Cloud Infrastructure concepts. Adds exposure to cloud-based AI services and their role in modern technology solutions.",
  },
  {
    name: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    date: "Refer to certificate",
    file: "cisco-cybersecurity.pdf",
    description:
      "Learned basic cybersecurity concepts, common digital threats and the importance of protecting systems and information. This awareness supports a security-conscious approach to software development.",
  },
  {
    name: "FCF – Introduction to the Threat Landscape 3.0",
    organization: "Fortinet",
    date: "Refer to certificate",
    file: "fortinet-threat-landscape.pdf",
    description:
      "Explored the modern cybersecurity threat landscape and common security risks. Developed foundational awareness of digital threats and the importance of secure technology practices.",
  },
  {
    name: "Tata Crucible Campus Quiz 2025 – Prelims Level 1",
    organization: "Tata / Internshala",
    date: "2025",
    file: "tata-crucible-quiz.pdf",
    description:
      "Participated in the preliminary level of the Tata Crucible Campus Quiz. This experience reflects my interest in general knowledge, business awareness and continuous learning.",
  },
];

const visibleCount = 2;
const totalCertificates = certificates.length;

const Certificates = () => {
  const [showAll, setShowAll] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const visibleCertificates = certificates.slice(0, visibleCount);
  const remainingCount = totalCertificates - visibleCount;

  const openCertificate = (certificate) => {
    setShowAll(false);
    setSelectedCertificate(certificate);
  };

  const closeCertificate = () => {
    setSelectedCertificate(null);
  };

  useEffect(() => {
    const isModalOpen = showAll || Boolean(selectedCertificate);

    document.body.style.overflow = isModalOpen ? "hidden" : "";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowAll(false);
        setSelectedCertificate(null);
      }
    };

    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showAll, selectedCertificate]);

  return (
    <section className="certificates" id="certificates">
      <div className="certificates-container">

        {/* SECTION HEADING */}
        <div className="certificates-heading">
          <p className="section-tag">LEARNING & ACHIEVEMENTS</p>

          <h2>
            Certifications & <span>Achievements.</span>
          </h2>

          <p className="certificates-intro">
            A collection of certifications reflecting my
            continuous learning across software development,
            data analytics and emerging technologies.
          </p>
        </div>

        {/* FEATURED CERTIFICATES */}
        <div className="featured-certificates">
          {visibleCertificates.map((certificate) => (
            <article
              className="featured-certificate"
              key={certificate.file}
            >
              <button
                type="button"
                className="featured-preview"
                onClick={() => openCertificate(certificate)}
                aria-label={`View ${certificate.name}`}
              >
                <iframe
                  src={`/certificates/${certificate.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title={certificate.name}
                  tabIndex="-1"
                  loading="lazy"
                />

                <span className="preview-label">
                  View Certificate ↗
                </span>
              </button>

              <div className="featured-info">
                <span className="certificate-organization">
                  {certificate.organization}
                </span>

                <h3>{certificate.name}</h3>

                <p className="certificate-date">
                  {certificate.date}
                </p>

                <button
                  type="button"
                  className="text-link"
                  onClick={() => openCertificate(certificate)}
                >
                  View Details ↗
                </button>
              </div>
            </article>
          ))}

          {/* VIEW ALL CARD */}
          <button
            type="button"
            className="view-all-card"
            onClick={() => setShowAll(true)}
          >
            <span className="view-all-count">
              +{remainingCount}
            </span>

            <span className="view-all-label">
              View All Certificates
            </span>

            <span className="view-all-arrow">
              Explore Collection ↗
            </span>
          </button>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="achievement-strip">
          <p className="section-tag">BEYOND CERTIFICATIONS</p>

          <h3>Achievements & Recognition</h3>

          <div className="achievement-grid">
            <article className="achievement-card">
              <span className="achievement-number">₹10,000</span>

              <h4>College Attendance Cash Award</h4>

              <p>
                Received a ₹10,000 cash award in recognition
                of attendance at college.
              </p>
            </article>

            <article className="achievement-card">
              <span className="achievement-number">Research</span>

              <h4>NSSAFE Research Paper Award</h4>

              <p>
                Recognized for the SAFECROSS research paper
                presentation on an Automatic Railway
                Crossing Gate System at NSSAFE-2025.
              </p>
            </article>

            <article className="achievement-card">
              <span className="achievement-number">Participation</span>

              <h4>Hackathon Participation</h4>

              <p>
                Participated in hackathon activities,
                exploring problem-solving, teamwork and
                technology-based ideas.
              </p>
            </article>
          </div>
        </div>
      </div>

      {/* ALL CERTIFICATES GALLERY */}
      {showAll && (
        <div
          className="certificate-modal"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowAll(false);
            }
          }}
        >
          <div className="certificate-modal-content">
            <div className="modal-heading">
              <div>
                <p className="section-tag">MY LEARNING JOURNEY</p>

                <h2>
                  All <span>Certificates.</span>
                </h2>

                <p>
                  {totalCertificates} certificates and learning credentials
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={() => setShowAll(false)}
                aria-label="Close certificates gallery"
              >
                ×
              </button>
            </div>

            <div className="all-certificates-grid">
              {certificates.map((certificate) => (
                <article
                  className="all-certificate-card"
                  key={certificate.file}
                >
                  <button
                    type="button"
                    className="all-certificate-preview"
                    onClick={() => openCertificate(certificate)}
                    aria-label={`Open ${certificate.name}`}
                  >
                    <iframe
                      src={`/certificates/${certificate.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                      title={certificate.name}
                      tabIndex="-1"
                      loading="lazy"
                    />

                    <span>View Certificate ↗</span>
                  </button>

                  <div className="all-certificate-info">
                    <span className="certificate-organization">
                      {certificate.organization}
                    </span>

                    <h3>{certificate.name}</h3>

                    <p className="certificate-date">
                      {certificate.date}
                    </p>

                    <p className="certificate-description">
                      {certificate.description}
                    </p>

                    <button
                      type="button"
                      className="text-link"
                      onClick={() => openCertificate(certificate)}
                    >
                      View Details ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM CERTIFICATE LIGHTBOX */}
      {selectedCertificate && (
        <div
          className="certificate-detail-modal"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeCertificate();
            }
          }}
        >
          <div className="certificate-detail-content">
            <div className="detail-heading">
              <div>
                <span className="certificate-organization">
                  {selectedCertificate.organization}
                </span>

                <h2>{selectedCertificate.name}</h2>

                <p className="certificate-date">
                  {selectedCertificate.date}
                </p>
              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeCertificate}
                aria-label="Close certificate preview"
              >
                ×
              </button>
            </div>

            <div className="detail-preview">
              <iframe
                src={`/certificates/${selectedCertificate.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title={selectedCertificate.name}
              />
            </div>

            <div className="detail-footer">
              <p>{selectedCertificate.description}</p>

              <a
                href={`/certificates/${selectedCertificate.file}`}
                target="_blank"
                rel="noreferrer"
                className="certificate-link"
              >
                Open Original PDF ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
