// src/components/Hero.js
import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero d-flex align-items-center text-center">
      <div className="container">
        <video className="hero-video" src="/videos/bg.mp4" autoPlay loop muted playsInline />
        <h1>Transforming Spaces with Style</h1>
        <p>Lee UG Interiors brings your dream designs to life with elegance and comfort.</p>
        <Link to="/services" className="btn btn-primary">Our Services</Link>
      </div>
    </section>
  );
};

export default Hero;
