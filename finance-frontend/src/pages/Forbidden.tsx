import React from 'react';
import { Link } from 'react-router-dom';

const Forbidden = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-500 to-red-700">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-4">403</h1>
        <p className="text-2xl mb-8">Access Forbidden</p>
        <p className="text-lg mb-8">You don't have permission to access this page.</p>
        <Link to="/records" className="btn-primary">
          Go to Records
        </Link>
      </div>
    </div>
  );
};

export default Forbidden;
