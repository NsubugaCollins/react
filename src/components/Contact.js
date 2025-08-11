import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      const response = await fetch('https://formspree.io/f/xldnjbod', { // Replace with your Formspree endpoint
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="contact container py-5">
      <h2 className="text-center mb-5">Get in Touch</h2>

      <div className="row gy-4">
        {/* Contact Form */}
        <div className="col-md-6">
          <form className="contact-form shadow p-4 rounded bg-white" onSubmit={handleSubmit}>
            {submitted && (
              <div className="alert alert-success text-center">Thank you! Your message has been sent.</div>
            )}
            {error && (
              <div className="alert alert-danger text-center">Oops! Something went wrong. Try again later.</div>
            )}
            <div className="form-group mb-4">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control form-control-lg rounded"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group mb-4">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control form-control-lg rounded"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group mb-4">
              <label className="form-label">Message</label>
              <textarea
                name="message"
                className="form-control form-control-lg rounded"
                rows="5"
                placeholder="Type your message..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100 btn-lg rounded">Send Message</button>
          </form>
        </div>

        {/* Contact Info */}
        <div className="col-md-6">
          <div className="contact-info bg-light shadow p-4 rounded h-100">
            <p><strong>Phone:</strong> +256 700 123 456</p>
            <p><strong>Email:</strong> info@leeuginteriors.com</p>
            <p><strong>Location:</strong> Kampala, Uganda</p>

            <div className="social-icons d-flex flex-wrap gap-4 justify-content-center mt-4">
              <div className="social-item d-flex align-items-center gap-2">
                <a href="https://www.facebook.com/share/1Duf1eD4nS/" target="_blank" rel="noopener noreferrer" className="icon facebook">
                  <img src="/icons/FB.png" alt="Facebook" width="32" />
                </a>
              </div>
              <div className="social-item d-flex align-items-center gap-2">
                <a href="https://x.com/amanya73297?t=KkObpvFhC0Dw3rblXwPrRQ&s=08" target="_blank" rel="noopener noreferrer" className="icon twitter">
                  <img src="/icons/X.png" alt="X (Twitter)" width="32" />
                </a>
              </div>
              <div className="social-item d-flex align-items-center gap-2">
                <a href="https://www.tiktok.com/@lee.ug.interiors?_t=ZM-8x3fSFnJ3OI&_r=1" target="_blank" rel="noopener noreferrer" className="icon tiktok">
                  <img src="/icons/tiktok.png" alt="TikTok" width="32" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
