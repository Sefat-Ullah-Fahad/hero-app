import React from "react";
import { FaStar } from "react-icons/fa";
import { MdDownload } from "react-icons/md";
import { Link } from "react-router";

const TrandingApps = ({ app }) => {


  const {image, title, companyName, downloads, ratingAvg, id} = app

  return (
    

   <Link to={`./appsDetails/${id}`} className="card bg-base-100 shadow-sm mt-8 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto transition-transform duration-300 hover:scale-105">
  {/* Image Section */}
  <figure className="px-3 pt-3 sm:px-4 sm:pt-4">
    <img
      src={image}
      alt={title}
      className="rounded-xl w-full h-auto max-h-52 sm:max-h-60 md:max-h-64 object-cover"
      loading="lazy"
    />
  </figure>

  {/* Content Section */}
  <div className="px-4 sm:px-5 pt-3 pb-5 text-center sm:text-left">
    <h3 className="mb-2 text-base sm:text-lg md:text-xl font-semibold text-gray-800">
      {companyName}
    </h3>

    <div className="flex flex-col sm:flex-row sm:justify-between gap-3 mb-2">
      {/* Downloads */}
      <div className="bg-gray-200 px-3 sm:px-4 py-2 rounded-md text-[rgba(0,211,144,1)] flex justify-center sm:justify-start">
        <span className="flex items-center font-semibold text-sm sm:text-base">
          <MdDownload className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> {downloads}
        </span>
      </div>

      {/* Rating */}
      <div className="bg-[rgba(255,240,225,1)] px-3 sm:px-4 py-2 rounded-md text-[rgba(255,136,17,1)] flex justify-center sm:justify-start">
        <span className="flex items-center font-semibold text-sm sm:text-base">
          <FaStar className="mr-2 w-4 h-4 sm:w-5 sm:h-5" /> {ratingAvg}
        </span>
      </div>
    </div>
  </div>
</Link>

    
  );
};

export default TrandingApps;
