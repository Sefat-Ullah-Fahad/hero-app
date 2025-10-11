// import React from 'react';
// import logo from "../../assets/logo.png"
// import { Link } from 'react-router';
// import { FaGithub } from 'react-icons/fa';

// const Navbar = () => {
//     return (
//         <div className="navbar bg-base-100 shadow-sm">
//   <div className="navbar-start">
//     <div className="dropdown">
//       <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
//       </div>
//       <ul
//         tabIndex={0}
//         className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
//         <li><Link to={'/'}>Home</Link></li>
//         <li> <Link to={'/apps'}>Apps</Link></li>
//         <li><Link to={'/installation'}>Installation</Link></li>
//       </ul>
//     </div>
//     <Link to={'/'} className='flex items-center'>
//         <img className='w-[40px] h-[40px]' src={logo} alt="" />
//          <span className=" text-xl font-bold bg-gradient-to-r from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent">HERO.IO</span>
//     </Link>
   
//   </div>
//   <div className="navbar-center hidden lg:flex">
//     <ul className="menu menu-horizontal px-1">
//        <li><Link to={'/'}>Home</Link></li>
//         <li> <Link to={'/apps'}>Apps</Link></li>
//         <li><Link to={'/installation'}>Installation</Link></li>
//     </ul>
//   </div>
//   <div className="navbar-end">
//     <Link to='https://github.com/Sefat-Ullah-Fahad/' className="btn bg-gradient-to-r from-[#9F62F2] to-[#632EE3] text-white"> <FaGithub  className='w-[20px] h-[20px]' /> Contribute</Link>
//   </div>
// </div>
//     );
// };

// export default Navbar;



import React from "react";
import logo from "../../assets/logo.png";
import { Link, useLocation } from "react-router";
import { FaGithub } from "react-icons/fa";

const Navbar = () => {
  const location = useLocation();

  // ✅ Active link চেক করার জন্য হেল্পার ফাংশন
  const isActive = (path) => location.pathname === path;

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="navbar-start">
        {/* Dropdown menu (mobile) */}
        <div className="dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost lg:hidden"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow"
          >
            <li>
              <Link
                to="/"
                className={isActive("/") ? "text-[#632EE3] font-semibold" : ""}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/apps"
                className={isActive("/apps") ? "text-[#632EE3] font-semibold" : ""}
              >
                Apps
              </Link>
            </li>
            <li>
              <Link
                to="/installation"
                className={isActive("/installation") ? "text-[#632EE3] font-semibold" : ""}
              >
                Installation
              </Link>
            </li>
          </ul>
        </div>

        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img className="w-[40px] h-[40px]" src={logo} alt="Logo" />
          <span className="text-xl font-bold bg-gradient-to-r from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent ml-1">
            HERO.IO
          </span>
        </Link>
      </div>

      {/* Center menu (desktop) */}
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-2">
          <li>
            <Link
              to="/"
              className={`px-3 py-2 rounded-md transition-all duration-300 ${
                isActive("/") ? "bg-[#632EE3] text-white" : "hover:text-[#632EE3]"
              }`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/apps"
              className={`px-3 py-2 rounded-md transition-all duration-300 ${
                isActive("/apps")
                  ? "bg-[#632EE3] text-white"
                  : "hover:text-[#632EE3]"
              }`}
            >
              Apps
            </Link>
          </li>
          <li>
            <Link
              to="/installation"
              className={`px-3 py-2 rounded-md transition-all duration-300 ${
                isActive("/installation")
                  ? "bg-[#632EE3] text-white"
                  : "hover:text-[#632EE3]"
              }`}
            >
              Installation
            </Link>
          </li>
        </ul>
      </div>

      {/* Right side button */}
      <div className="navbar-end">
        <Link
          to="https://github.com/Sefat-Ullah-Fahad/"
          target="_blank"
          className="btn bg-gradient-to-r from-[#9F62F2] to-[#632EE3] text-white"
        >
          <FaGithub className="w-[20px] h-[20px]" /> Contribute
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
