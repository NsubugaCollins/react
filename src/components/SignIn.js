// src/components/SignIn.js
import React from 'react';

const SignIn = () => {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Sign In</h2>
      <form className="mx-auto" style={{ maxWidth: '500px' }}>
        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input type="email" className="form-control" placeholder="email@example.com" />
        </div>
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input type="password" className="form-control" />
        </div>
        <button type="submit" className="btn btn-primary w-100">Sign In</button>
      </form>
    </div>
  );
};

export default SignIn;
