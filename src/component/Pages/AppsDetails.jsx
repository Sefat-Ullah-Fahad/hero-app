


// import React, { useState } from "react";
// import { useParams } from "react-router";
// import useApps from "../../Hooks/useApps";
// import download from "../../assets/icon-downloads.png";
// import star from "../../assets/icon-ratings.png";
// import reviwe from "../../assets/icon-review.png";

// const AppsDetails = () => {
//   const { id } = useParams();
//   const { apps, loading } = useApps();
//   const app = apps?.find((a) => String(a.id) === id);

//   const [installed, setInstalled] = useState(false);

//   if (loading) return <p>Loading.....</p>;
//   if (!app) return <p>App not found!</p>;

//   const { image, title, companyName, reviews, ratingAvg, downloads, size } = app;

//   const handleInstallClick = () => {
//     setInstalled(true);

//     // ✅ শুধু ID save হবে
//     const savedIds = JSON.parse(localStorage.getItem("installedAppIds")) || [];
//     if (!savedIds.includes(app.id)) {
//       savedIds.push(app.id);
//       localStorage.setItem("installedAppIds", JSON.stringify(savedIds));
//     }

//     alert("✅ App Installed Successfully!");
//   };

//   return (
//     <div className="bg-[#d2d2d2a5]">
//       <div className="max-w-7xl mx-auto min-h-screen px-4 sm:px-6 lg:px-8 py-10">
//         <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start text-center lg:text-left justify-center lg:justify-start">
//           {/* Image */}
//           <img
//             src={image}
//             alt={title}
//             className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-[370px] h-auto sm:h-[370px] rounded-lg shadow-2xl object-cover"
//           />

//           {/* Details Section */}
//           <div className="w-full max-w-xl">
//             <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">{title}</h1>
//             <p className="py-3 text-sm sm:text-base">
//               Developed by: <span className="font-semibold">{companyName}</span>
//             </p>
//             <div className="border border-gray-400"></div>

//             {/* Stats Section */}
//             <div className="pt-10 pb-8 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap gap-8 sm:gap-12 lg:gap-20 justify-center lg:justify-start text-center lg:text-left">
//               <div className="flex flex-col items-center lg:items-start">
//                 <img className="w-8 h-8 sm:w-10 sm:h-10 mb-2" src={download} alt="downloads" />
//                 <p className="text-sm sm:text-base">Downloads</p>
//                 <span className="text-2xl sm:text-3xl md:text-4xl font-bold">{downloads}</span>
//               </div>

//               <div className="flex flex-col items-center lg:items-start">
//                 <img className="w-8 h-8 sm:w-10 sm:h-10 mb-2" src={star} alt="ratings" />
//                 <p className="text-sm sm:text-base">Average Ratings</p>
//                 <span className="text-2xl sm:text-3xl md:text-4xl font-bold">{ratingAvg}</span>
//               </div>

//               <div className="flex flex-col items-center lg:items-start">
//                 <img className="w-8 h-8 sm:w-10 sm:h-10 mb-2" src={reviwe} alt="reviews" />
//                 <p className="text-sm sm:text-base">Total Reviews</p>
//                 <span className="text-2xl sm:text-3xl md:text-4xl font-bold">{reviews}</span>
//               </div>
//             </div>

//             {/* Install Button */}
//             <div className="flex justify-center lg:justify-start">
//               <button
//                 className="btn btn-success text-white text-sm sm:text-base px-6 sm:px-8 py-3 hover:scale-105 transition-transform duration-300"
//                 onClick={handleInstallClick}
//               >
//                 {installed ? "Installed" : `Install Now (${size} MB)`}
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="border border-gray-400 mt-8"></div>
//       </div>
//     </div>
//   );
// };

// export default AppsDetails;



import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import useApps from "../../Hooks/useApps";
import download from "../../assets/icon-downloads.png";
import star from "../../assets/icon-ratings.png";
import review from "../../assets/icon-review.png";

const AppsDetails = () => {
  const { id } = useParams();
  const { apps, loading } = useApps();
  const app = apps?.find((a) => String(a.id) === id);
  const [installed, setInstalled] = useState(false);

  // ✅ পেজে ঢোকার সময় localStorage থেকে চেক করবে
  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem("installedAppIds")) || [];
    if (app && savedIds.includes(app.id)) {
      setInstalled(true);
    }
  }, [app]);

  if (loading) return <p>Loading.....</p>;
  if (!app) return <p>App not found!</p>;

  const {
    image,
    title,
    companyName,
    reviews,
    ratingAvg,
    downloads,
    size,
    description,
    ratings,
  } = app;

  const handleInstallClick = () => {
    const savedIds = JSON.parse(localStorage.getItem("installedAppIds")) || [];
    if (!savedIds.includes(app.id)) {
      savedIds.push(app.id);
      localStorage.setItem("installedAppIds", JSON.stringify(savedIds));
    }
    setInstalled(true);
    alert("✅ App Installed Successfully!");
  };

  // ⭐ max rating বের করা (bar chart width হিসাবের জন্য)
  const maxRatingCount = ratings ? Math.max(...ratings.map((r) => r.count)) : 1;

  return (
    <div className="bg-[#d2d2d2a5]">
      <div className="max-w-7xl mx-auto min-h-screen px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start text-center lg:text-left justify-center lg:justify-start">
          {/* Image */}
          <img
            src={image}
            alt={title}
            className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:w-[370px] h-auto sm:h-[370px] rounded-lg shadow-2xl object-cover"
          />

          {/* Details Section */}
          <div className="w-full max-w-xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2">
              {title}
            </h1>
            <p className="py-3 text-sm sm:text-base">
              Developed by: <span className="font-semibold">{companyName}</span>
            </p>
            <div className="border border-gray-400"></div>

            {/* Stats Section */}
            <div className="pt-10 pb-8 flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap gap-8 sm:gap-12 lg:gap-20 justify-center lg:justify-start text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start">
                <img
                  className="w-8 h-8 sm:w-10 sm:h-10 mb-2"
                  src={download}
                  alt="downloads"
                />
                <p className="text-sm sm:text-base">Downloads</p>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold">
                  {downloads}
                </span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <img
                  className="w-8 h-8 sm:w-10 sm:h-10 mb-2"
                  src={star}
                  alt="ratings"
                />
                <p className="text-sm sm:text-base">Average Ratings</p>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold">
                  {ratingAvg}
                </span>
              </div>

              <div className="flex flex-col items-center lg:items-start">
                <img
                  className="w-8 h-8 sm:w-10 sm:h-10 mb-2"
                  src={review}
                  alt="reviews"
                />
                <p className="text-sm sm:text-base">Total Reviews</p>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold">
                  {reviews}
                </span>
              </div>
            </div>

            {/* Install Button */}
            <div className="flex justify-center lg:justify-start">
              <button
                className={`btn text-white text-sm sm:text-base px-6 sm:px-8 py-3 hover:scale-105 transition-transform duration-300 ${
                  installed ? "bg-gray-400 cursor-not-allowed" : "btn-success"
                }`}
                onClick={handleInstallClick}
                disabled={installed}
              >
                {installed ? "Installed" : `Install Now (${size} MB)`}
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border border-gray-400 mt-8 mb-6"></div>

        {/* Ratings Section */}
        {ratings && (
          <div className="mb-10">
            <h2 className="text-xl font-semibold mb-4">Ratings</h2>
            {ratings.map((r) => (
              <div key={r.name} className="flex items-center gap-3 mb-2">
                <span className="w-10 text-sm">{r.name}</span>
                <div className="bg-gray-300 w-full h-3 rounded">
                  <div
                    className="bg-orange-500 h-3 rounded"
                    style={{
                      width: `${(r.count / maxRatingCount) * 100}%`,
                    }}
                  ></div>
                </div>
                <span className="text-xs text-gray-700">{r.count}</span>
              </div>
            ))}
          </div>
        )}

        {/* Description Section */}
        <div className="mt-5">
          <h2 className="text-xl font-semibold mb-3">Description</h2>
          <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AppsDetails;
