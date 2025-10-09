import React from "react";
import { FaStar } from "react-icons/fa";
import { MdDownload } from "react-icons/md";

const TrandingApps = ({ app }) => {
  console.log(app);

  const {image, companyName, downloads, ratingAvg} = app

  return (
    
      <div className="card bg-base-100  shadow-sm mt-8">
        <figure className="px-10 pt-10 ">
          <img
            src={image}
            alt="Apps"
            className="rounded-xl"
          />
        </figure>
            <div className="px-10 pt-3">
                <h3 className="mb-2">{companyName}</h3>
                <div className="flex justify-between mb-5">
                  <div className="bg-gray-200 px-3 py-1 rounded-[5px] text-[rgba(0,211,144,1)]">
                      <span className="flex items-center font-semibold"> <MdDownload  className="mr-2 w-[16px] h-[16px]"/> {downloads}</span>
                  </div>
                   <div className="bg-[rgba(255,240,225,1)] px-3 py-1 rounded-[5px] text-[rgba(255,136,17,1)]">
                      <span className="flex items-center font-semibold"> <FaStar   className="mr-2 w-[16px] h-[16px]"/> {ratingAvg}</span>
                  </div>
                </div>
            </div>
      </div>
    
  );
};

export default TrandingApps;
