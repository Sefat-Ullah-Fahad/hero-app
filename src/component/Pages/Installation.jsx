


// import React, { useEffect, useState } from "react";
// import useApps from "../../Hooks/useApps";



// const InstalledApps = () => {
//   const { apps, loading } = useApps();
//   const [installedIds, setInstalledIds] = useState([]);
//   const [sortOrder, setSortOrder] = useState("default");

//   useEffect(() => {
//     const savedIds = JSON.parse(localStorage.getItem("installedAppIds")) || [];
//     setInstalledIds(savedIds);
//   }, []);

//   if (loading) return <p>Loading...</p>;

//   // Filter only installed apps from main app list
//   const installedApps = apps.filter((app) => installedIds.includes(app.id));

//   // Sort apps by size
//   const sortedApps = [...installedApps];
//   if (sortOrder === "asc") sortedApps.sort((a, b) => a.size - b.size);
//   if (sortOrder === "desc") sortedApps.sort((a, b) => b.size - a.size);

//   // Uninstall handler
//   const handleUninstall = (id) => {
//     const updatedIds = installedIds.filter((appId) => appId !== id);
//     setInstalledIds(updatedIds);
//     localStorage.setItem("installedAppIds", JSON.stringify(updatedIds));
    
//   };

//   return (
//     <div className="bg-[#f8f9fa] min-h-screen py-10">

//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mt-10 mb-10">
//             <h1 className="text-5xl font-bold">Your Installed Apps</h1>
//             <p className="text-xl font-normal mt-5">Explore All Trending Apps on the Market developed by us</p>
//         </div>
//         {/* Header Section */}
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-lg font-semibold text-gray-800">
//             {sortedApps.length} {sortedApps.length === 1 ? "App Found" : "Apps Found"}
//           </h2>

//           <div className="flex items-center gap-2">
//             <label className="text-sm text-gray-600">Sort By Size:</label>
//             <select
//               value={sortOrder}
//               onChange={(e) => setSortOrder(e.target.value)}
//               className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none"
//             >
//               <option value="default">Default</option>
//               <option value="asc">Smallest First</option>
//               <option value="desc">Largest First</option>
//             </select>
//           </div>
//         </div>

//         {/* Installed Apps List */}
//         {sortedApps.length === 0 ? (
//           <p className="text-center text-gray-500 py-10">No installed apps found!</p>
//         ) : (
//           <div className="space-y-4">
//             {sortedApps.map((app) => (
//               <div
//                 key={app.id}
//                 className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
//               >
//                 <div className="flex items-center gap-4">
//                   <img
//                     src={app.image}
//                     alt={app.title}
//                     className="w-14 h-14 rounded-md object-cover bg-gray-100"
//                   />
//                   <div>
//                     <h3 className="text-base font-semibold text-gray-800">{app.title}</h3>
//                     <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
//                       <span>📥 {app.downloads}</span>
//                       <span>⭐ {app.ratingAvg}</span>
//                       <span>{app.size} MB</span>
//                     </div>
//                   </div>
//                 </div>

//                 <button
//                   onClick={() => handleUninstall(app.id)}
//                   className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
//                 >
//                   Uninstall
//                 </button>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default InstalledApps;



import React, { useEffect, useState } from "react";
import useApps from "../../Hooks/useApps";
import Loading from "../Shared/Loading"; // ✅ Loader import

const InstalledApps = () => {
  const { apps, loading } = useApps();
  const [installedIds, setInstalledIds] = useState([]);
  const [sortOrder, setSortOrder] = useState("default");
  const [pageLoading, setPageLoading] = useState(true); // ✅ Local loader state

  useEffect(() => {
    // simulate small delay for smooth loader effect
    const timeout = setTimeout(() => setPageLoading(false), 800);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const savedIds = JSON.parse(localStorage.getItem("installedAppIds")) || [];
    setInstalledIds(savedIds);
  }, []);

  // 🔹 যদি main data বা page এখনো লোড না হয়, তাহলে loading দেখাও
  if (loading || pageLoading) return <Loading />;

  // Filter only installed apps from main app list
  const installedApps = apps.filter((app) => installedIds.includes(app.id));

  // Sort apps by size
  const sortedApps = [...installedApps];
  if (sortOrder === "asc") sortedApps.sort((a, b) => a.size - b.size);
  if (sortOrder === "desc") sortedApps.sort((a, b) => b.size - a.size);

  // Uninstall handler
  const handleUninstall = (id) => {
    const updatedIds = installedIds.filter((appId) => appId !== id);
    setInstalledIds(updatedIds);
    localStorage.setItem("installedAppIds", JSON.stringify(updatedIds));
  };

  return (
    <div className="bg-[#f8f9fa] min-h-screen py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mt-10 mb-10">
          <h1 className="text-5xl font-bold">Your Installed Apps</h1>
          <p className="text-xl font-normal mt-5">
            Explore All Trending Apps on the Market developed by us
          </p>
        </div>

        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold text-gray-800">
            {sortedApps.length}{" "}
            {sortedApps.length === 1 ? "App Found" : "Apps Found"}
          </h2>

          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-600">Sort By Size:</label>
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none"
            >
              <option value="default">Default</option>
              <option value="asc">Smallest First</option>
              <option value="desc">Largest First</option>
            </select>
          </div>
        </div>

        {/* Installed Apps List */}
        {sortedApps.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No installed apps found!
          </p>
        ) : (
          <div className="space-y-4">
            {sortedApps.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={app.image}
                    alt={app.title}
                    className="w-14 h-14 rounded-md object-cover bg-gray-100"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-gray-800">
                      {app.title}
                    </h3>
                    <div className="flex items-center gap-3 text-sm text-gray-500 mt-1">
                      <span>📥 {app.downloads}</span>
                      <span>⭐ {app.ratingAvg}</span>
                      <span>{app.size} MB</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleUninstall(app.id)}
                  className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-md transition-colors"
                >
                  Uninstall
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InstalledApps;

