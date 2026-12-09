
import { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  }

  return (
    <main className="content-page">
      <section className="page-heading">
        <span>LET'S TALK</span>
        <h1>Get In Touch</h1>
        <p>
          Have a project or an idea? We'd love to hear
          from you.
        </p>
      </section>

      <section className="contact-container">
        <div className="contact-info">
          <h2>Let's build something great together.</h2>

          <p>
            Reach out to us and let's discuss how we
            can help turn your ideas into reality.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <h4>Email</h4>
              <p>albashirmaigaribeti7@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h4>Location</h4>
              <p>Abuja, Nigeria</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted && (
            <div className="success-message">
              Thank you! Your message has been received.
            </div>
          )}

          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            name="subject"
            type="text"
            placeholder="What is this about?"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Write your message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Send Message →
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
