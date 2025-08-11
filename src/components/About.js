import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page container py-5">
      <h2 className="text-center mb-4">About Us</h2>

      <div className="about-content mb-5">
        <p>
          <strong>LEE UG INTERIORS</strong> is a Ugandan based interior design company that is dedicated to
          transforming spaces into stylish, functional, and inspiring environments. Founded with a passion for creative
          expression and commitment to quality, we specialize in <strong>RESIDENTIAL</strong>, <strong>COMMERCIAL</strong> and
          <strong> HOSPITALITY</strong> interior design.
        </p>
        <p>
          At LEE UG INTERIORS, we believe that every space has the potential to tell a story. Our team of experienced
          designers, specialized fabricators, decorators and even creative artisans work closely with clients to understand
          their needs, preferences, and vision from conceptualization to final execution. We ensure a seamless and
          collaborative design experience.
        </p>
        <p>
          Our designs blend local cultural influences with modern design principles to create environments that are not only
          visually appealing but also practical and sustainable. Through innovative design, high-quality walls, and expert
          craftsmanship, we aim to exceed expectations and enhance the way people live, work, and interact with their space.
        </p>
        <h4 className="mt-4 text-center" >Our Mission</h4>
        <p>
          To deliver tailored design solutions that reflect the unique personalities and lifestyle of our cherished clients.
          <br />
          <p style={{ textAlign: 'center', fontWeight: 'bold', textDecoration: 'underline', fontSize: '2rem', fontStyle: 'italic', padding: '20px' }}>
               “WORK BEYOND OUR CLIENTS' EXPECTATION”
          </p>
        </p>
      </div>

      {/* Lower Contact Section */}
      <div className="contact-section bg-light p-4 rounded shadow text-center">
        <h5 className="mb-3">Contact Us</h5>
        <p><strong>Phone:</strong> +256 700 123 456</p>
        <p><strong>Email:</strong> info@leeuginteriors.com</p>
        <p><strong>Location:</strong> Kampala, Uganda</p>

        <div className="social-icons d-flex justify-content-center gap-4 mt-3">
          <a href="https://www.facebook.com/share/1Duf1eD4nS/" target="_blank" rel="noopener noreferrer">
            <img src="/icons/FB.png" alt="Facebook" width="32" />
          </a>
          <a href="https://x.com/amanya73297?t=KkObpvFhC0Dw3rblXwPrRQ&s=08" target="_blank" rel="noopener noreferrer">
            <img src="/icons/X.png" alt="X" width="32" />
          </a>
          <a href="https://www.tiktok.com/@lee.ug.interiors?_t=ZM-8x3fSFnJ3OI&_r=1" target="_blank" rel="noopener noreferrer">
            <img src="/icons/tiktok.png" alt="TikTok" width="32" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
