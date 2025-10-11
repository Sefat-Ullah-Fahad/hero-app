import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-white/80 backdrop-blur-sm z-[9999]">
      <div className="relative">
        <div className="w-14 h-14 border-4 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
        <div className="absolute inset-0 flex justify-center items-center">
          <div className="w-4 h-4 bg-blue-600 rounded-full animate-ping"></div>
        </div>
      </div>
    </div>
  );
};

export default Loading;
