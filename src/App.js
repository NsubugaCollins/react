// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Footer from './components/Footer';
import Contact from './components/Contact';
import Products from './components/products';



import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  return (
    <Router>
      <div>
        <Navbar />

        <Routes>
          <Route path="/" element={<Hero />} />

          <Route path="/services" element={
            <div className="container my-5">
              <h2 className="text-center">Our Services</h2>
              <p className="text-center">Explore elegant interior design services tailored for your space.</p>
            </div>
          } />

          <Route path="/products" element={
            <Products/>
          
          } />
           {/* <div className="container my-5">
              <h2 className="text-center">Our Products</h2>
              <p className="text-center">Premium furniture and interior accessories coming soon.</p>
            </div>
            */}

          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
