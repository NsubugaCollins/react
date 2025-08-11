import React, { useState } from 'react';
import './Products.css';

const Products = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const productsData = [
    // Kitchen
    {
      name: 'Blender',
      category: 'Kitchen',
      description: 'High-speed blender perfect for smoothies and soups.',
      image: '/images/kitchen1.jpg',
    },
    {
      name: 'Cookware Set',
      category: 'Kitchen',
      description: 'Non-stick cookware set with frying pans and saucepans.',
      image: '/images/kitchen2.jpg',
    },
    {
      name: 'Microwave Oven',
      category: 'Kitchen',
      description: 'Compact microwave oven with multiple power settings.',
      image: '/images/kitchen3.jpg',
    },

    // Bedroom
    {
      name: 'Bed Frame',
      category: 'Bedroom',
      description: 'Sturdy wooden bed frame with modern design.',
      image: '/images/bedroom1.jpg',
    },
    {
      name: 'Wardrobe',
      category: 'Bedroom',
      description: 'Spacious wardrobe with sliding doors and shelves.',
      image: '/images/bedroom2.jpg',
    },
    {
      name: 'Nightstand',
      category: 'Bedroom',
      description: 'Minimalist nightstand with drawer and open shelf.',
      image: '/images/bedroom3.jpg',
    },

    // Living Room
    {
      name: 'Sofa Set',
      category: 'Living Room',
      description: 'Comfortable three-seater sofa with cushions.',
      image: '/images/living3.jpg',
    },
    {
      name: 'Coffee Table',
      category: 'Living Room',
      description: 'Modern glass-top coffee table with metal frame.',
      image: '/images/dinning1.jpg',
    },
    {
      name: 'TV Stand',
      category: 'Living Room',
      description: 'Wooden TV stand with drawers and open shelves.',
      image: '/images/living2.jpg',
    },
  ];

  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categories = ['Kitchen', 'Bedroom', 'Living Room'];

  return (
    <div className="container py-5">
      <h1 className="mb-4 text-center">Product Categories</h1>

      {/* Search bar */}
      <div className="row justify-content-center mb-5">
        <div className="col-md-6 d-flex">
          <input
            type="text"
            className="form-control form-control-lg rounded"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="btn btn-primary btn-lg ms-2">Search</button>
        </div>
      </div>

      {categories.map((category) => (
        <div key={category}>
          <h2 className="mb-3">{category}</h2>
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {filteredProducts
              .filter((product) => product.category === category)
              .map((product, index) => (
                <div className="col" key={`${product.name}-${index}`}>
                  <div className="card h-100">
                    <img
                      src={product.image}
                      className="card-img-top"
                      alt={product.name}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{product.name}</h5>
                      <h6 className="card-subtitle mb-2 text-muted">
                        {category}
                      </h6>
                      <p className="card-text">{product.description}</p>
                    </div>
                  </div>
                </div>
              ))}
          </div>
          <div className="text-center mt-4">
            <button className="btn btn-secondary">View More</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
