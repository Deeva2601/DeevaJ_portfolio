
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus(
      "Thank you for reaching out! The contact form will be connected soon."
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <div className="contact-content">
          <p className="section-tag">GET IN TOUCH</p>

          <h2>
            Let's work <span>together.</span>
          </h2>

          <p className="contact-description">
            Have a project idea, an opportunity, or just want to
            connect? I'd love to hear from you. Feel free to
            drop me a message.
          </p>

          <div className="contact-details">
            <div className="contact-detail">
              <span className="contact-label">EMAIL</span>
              <a href="mailto:deevajain967@gmail.com" className="contact-link">
                deevajain967@gmail.com
              </a>
            </div>

            <div className="contact-detail">
              <span className="contact-label">LOCATION</span>
              <p>Indore, Madhya Pradesh, India</p>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Tell me about your project or query..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <span>↗</span>
            </button>

            {status && (
              <p className="form-status" role="status">
                {status}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
