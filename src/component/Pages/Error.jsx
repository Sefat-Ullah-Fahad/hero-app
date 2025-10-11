
import React from 'react';
import Navbar from '../Navigation/Navbar';
import Footer from '../Navigation/Footer';
import { Link } from 'react-router';
import errorPage from '../../assets/error-404.png';

const Error = () => {
  return (
    <div className="bg-[#d2d2d2a5] min-h-screen flex flex-col">
      {/* ✅ Navbar */}
      <Navbar />

      {/* ✅ Centered Error Section */}
      <div className="flex-grow flex flex-col items-center justify-center text-center px-4">
        <img
          src={errorPage}
          alt="Error Page"
          className="w-full max-w-md mb-6 animate-fadeIn"
        />
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
          Oops, page not found!
        </h1>
        <p className="text-gray-600 mb-6 text-sm sm:text-base">
          The page you are looking for is not available or might have been removed.
        </p>

        <Link
          to="/"
          className="btn mb-10 bg-gradient-to-r from-[#9F62F2] to-[#632EE3] text-white px-6 py-3 rounded-lg hover:scale-105 transition-transform duration-300"
        >
          Go Back Home
        </Link>
      </div>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
};

export default Error;
