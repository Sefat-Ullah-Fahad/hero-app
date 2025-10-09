import React from 'react';
import { FaAppStoreIos, FaGooglePlay } from 'react-icons/fa';


import appStore from '../../assets/appStore.png'
import playStore from '../../assets/playStore.png'
import hero from '../../assets/hero.png'
import { Link } from 'react-router';

const Banner = () => {
    return (
   
    <div>
  {/* Hero Section */}
  <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
    <div className="flex justify-center pt-16 sm:pt-20">
      <h1 className="text-4xl sm:text-5xl md:text-[60px] font-bold leading-tight md:leading-[1.2] w-full sm:w-[590px] text-center">
        We Build <br />
        <span className="bg-gradient-to-r from-[#9F62F2] to-[#632EE3] bg-clip-text text-transparent">
          Productive
        </span>{" "}
        Apps
      </h1>
    </div>

    <p className="text-center text-sm sm:text-base md:text-lg pt-4 pb-9">
      At HERO.IO, we craft innovative apps designed to make everyday life simpler,
      smarter, and more exciting. <br className="hidden sm:block" />
      Our goal is to turn your ideas into digital experiences that truly make an
      impact.
    </p>

    {/* App Buttons */}
    <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
      <Link
        to="https://play.google.com/store/games?hl=en"
        className="w-full sm:w-auto"
      >
        <button className="btn flex items-center justify-center gap-3 text-base sm:text-lg md:text-xl font-semibold px-5 py-3 sm:p-6 w-full sm:w-auto">
          <img className="w-6 h-6 sm:w-8 sm:h-8" src={playStore} alt="" />
          Google Play
        </button>
      </Link>

      <Link to="https://www.apple.com/app-store/" className="w-full sm:w-auto">
        <button className="btn flex items-center justify-center gap-3 text-base sm:text-lg md:text-xl font-semibold px-5 py-3 sm:p-6 w-full sm:w-auto">
          <img className="w-6 h-6 sm:w-8 sm:h-8" src={appStore} alt="" />
          App Store
        </button>
      </Link>
    </div>

    {/* Hero Image */}
    <div className="flex justify-center pt-10">
      <img src={hero} alt="" className="w-full max-w-[700px] px-4 sm:px-0" />
    </div>
  </div>

  {/* Stats Section */}
  <div className="bg-gradient-to-r from-[#9F62F2] to-[#632EE3] ">
    <div className="max-w-7xl mx-auto text-white text-center pt-10 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
        Trusted by Millions, Built for You
      </h1>

      <div className="flex flex-col sm:flex-row justify-evenly items-center gap-8 sm:gap-0 pt-10 pb-11">
        {/* Stat Box 1 */}
        <div>
          <p className="text-sm sm:text-base">Total Downloads</p>
          <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold">
            29.6M
          </span>
          <p className="text-xs sm:text-sm">21% more than last month</p>
        </div>

        {/* Stat Box 2 */}
        <div>
          <p className="text-sm sm:text-base">Active Users</p>
          <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold">
            12.4M
          </span>
          <p className="text-xs sm:text-sm">18% more than last month</p>
        </div>

        {/* Stat Box 3 */}
        <div>
          <p className="text-sm sm:text-base">Positive Reviews</p>
          <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold">
            9.8M
          </span>
          <p className="text-xs sm:text-sm">24% more than last month</p>
        </div>
      </div>
    </div>
  </div>
</div>


    );
};

export default Banner;