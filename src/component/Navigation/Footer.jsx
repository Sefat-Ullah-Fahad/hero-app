import React from 'react';
import logo from "../../assets/logo.png"
import { Link } from 'react-router';
import { FaFacebookSquare, FaLinkedin, FaTwitter } from 'react-icons/fa';


const Footer = () => {
    return (
      <footer className="bg-black text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Top Section */}
    <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start py-8 gap-6 sm:gap-0 text-center sm:text-left">
      {/* Logo */}
      <div className="flex flex-col items-center sm:items-start">
        <Link to={"/"} className="flex items-center justify-center sm:justify-start">
          <img className="w-8 h-8 sm:w-[30px] sm:h-[30px]" src={logo} alt="logo" />
          <span className="ml-2 text-lg sm:text-xl font-semibold text-white">
            HERO.IO
          </span>
        </Link>
      </div>

      {/* Social Links */}
      <div className="flex flex-col items-center sm:items-end">
        <h4 className="pb-3 text-base sm:text-lg font-medium">Social Links</h4>
        <div className="flex gap-4 sm:gap-3">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1877F2] transition-colors duration-300"
          >
            <FaFacebookSquare className="w-5 h-5 sm:w-[20px] sm:h-[20px]" />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0A66C2] transition-colors duration-300"
          >
            <FaLinkedin className="w-5 h-5 sm:w-[20px] sm:h-[20px]" />
          </a>
          <a
            href="https://x.com/?lang=en"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1DA1F2] transition-colors duration-300"
          >
            <FaTwitter className="w-5 h-5 sm:w-[20px] sm:h-[20px]" />
          </a>
        </div>
      </div>
    </div>

    {/* Bottom Section */}
    <div className="border-t border-gray-800 pt-5 pb-6">
      <aside className="flex justify-center text-center text-xs sm:text-sm">
        <p>
          Copyright © {new Date().getFullYear()} - All rights reserved by{" "}
          <span className="font-semibold">ACME Industries Ltd</span>
        </p>
      </aside>
    </div>
  </div>
</footer>

    );
};

export default Footer;