// // import React, { useEffect, useState } from "react";
// // import useApps from "../../Hooks/useApps";
// // import AllApps from "./AllApps";
// // import { IoSearchOutline } from "react-icons/io5";
// // import Loading from "../Shared/Loading"; // ✅ Loader Import

// // const Apps = () => {
// //   const { apps } = useApps();

// //   const [search, setSearch] = useState("");
// //   const [searchedApps, setSearchedApps] = useState([]);
// //   const [pageLoading, setPageLoading] = useState(true); // ✅ Page load loader
// //   const [searchLoading, setSearchLoading] = useState(false); // ✅ Search loader

// //   // 🌀 Page loading (first time)
// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setSearchedApps(apps);
// //       setPageLoading(false);
// //     }, 800);
// //     return () => clearTimeout(timer);
// //   }, [apps]);

// //   // 🌀 Search filter loading
// //   useEffect(() => {
// //     if (search.trim() === "") {
// //       setSearchedApps(apps);
// //       return;
// //     }

// //     setSearchLoading(true);

// //     const timer = setTimeout(() => {
// //       const term = search.trim().toLowerCase();
// //       const filtered = apps.filter((app) =>
// //         app.title.toLowerCase().includes(term)
// //       );
// //       setSearchedApps(filtered);
// //       setSearchLoading(false);
// //     }, 600); // ৬০০ms delay দিলে smooth feel হয়

// //     return () => clearTimeout(timer);
// //   }, [search, apps]);

// //   // ✅ যদি page লোড হচ্ছে
// //   if (pageLoading) return <Loading />;

// //   return (
// //     <div className="bg-[#d2d2d2a5] min-h-screen">
// //       <div className="text-center pt-20 pb-6">
// //         <h1 className="text-5xl font-bold p-2 pb-2">Our All Applications</h1>
// //         <p>Explore All Trending Apps on the Market developed by us</p>
// //       </div>

// //       <div className="my-10 max-w-7xl mx-auto">
// //         <div className="px-10 flex justify-between items-center">
// //           <h3 className="text-2xl font-semibold">
// //             ({searchedApps.length}) Apps Found
// //           </h3>
// //           <label className="flex items-center gap-2 border rounded-md bg-white p-2">
// //             <IoSearchOutline className="text-xl text-gray-600" />
// //             <input
// //               value={search}
// //               onChange={(e) => setSearch(e.target.value)}
// //               type="search"
// //               placeholder="Search Apps..."
// //               className="outline-none bg-transparent"
// //             />
// //           </label>
// //         </div>

// //         {/* 🌀 Search Loader */}
// //         {searchLoading ? (
// //           <div className="flex justify-center py-10">
// //             <div className="w-10 h-10 border-4 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
// //           </div>
// //         ) : (
// //           <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 md:px-8 gap-5 pb-10">
// //             {searchedApps.map((app) => (
// //               <AllApps key={app.id} app={app}></AllApps>
// //             ))}
// //           </div>
// //         )}
// //       </div>
// //     </div>
// //   );
// // };

// // export default Apps;


// import React, { useEffect, useState } from "react";
// import useApps from "../../Hooks/useApps";
// import AllApps from "./AllApps";
// import { IoSearchOutline } from "react-icons/io5";
// import Loading from "../Shared/Loading"; // ✅ Loader Import
// import { Link } from "react-router";
// import PageError from "./PageError";

// const Apps = () => {
//   const { apps } = useApps();

//   const [search, setSearch] = useState("");
//   const [searchedApps, setSearchedApps] = useState([]);
//   const [pageLoading, setPageLoading] = useState(true); // ✅ Page load loader
//   const [searchLoading, setSearchLoading] = useState(false); // ✅ Search loader

//   // 🌀 Page loading (first time)
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setSearchedApps(apps);
//       setPageLoading(false);
//     }, 800);
//     return () => clearTimeout(timer);
//   }, [apps]);

//   // 🌀 Search filter loading
//   useEffect(() => {
//     if (search.trim() === "") {
//       setSearchedApps(apps);
//       return;
//     }

//     setSearchLoading(true);

//     const timer = setTimeout(() => {
//       const term = search.trim().toLowerCase();
//       const filtered = apps.filter((app) =>
//         app.title.toLowerCase().includes(term)
//       );
//       setSearchedApps(filtered);
//       setSearchLoading(false);
//     }, 600); // ৬০০ms delay দিলে smooth feel হয়

//     return () => clearTimeout(timer);
//   }, [search, apps]);

//   // ✅ যদি page লোড হচ্ছে
//   if (pageLoading) return <Loading />;

//   return (
//     <div className="bg-[#d2d2d2a5] min-h-screen">
//       <div className="text-center pt-20 pb-6">
//         <h1 className="text-5xl font-bold p-2 pb-2">Our All Applications</h1>
//         <p>Explore All Trending Apps on the Market developed by us</p>
//       </div>

//       <div className="my-10 max-w-7xl mx-auto">
//         <div className="px-10 flex justify-between items-center">
//           <h3 className="text-2xl font-semibold">
//             ({searchedApps.length}) Apps Found
//           </h3>
//           <label className="flex items-center gap-2 border rounded-md bg-white p-2">
//             <IoSearchOutline className="text-xl text-gray-600" />
//             <input
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               type="search"
//               placeholder="Search Apps..."
//               className="outline-none bg-transparent"
//             />
//           </label>
//         </div>

//         {/* 🌀 Search Loader / No Apps Found / Grid */}
//         {searchLoading ? (
//           <div className="flex justify-center py-10">
//             <div className="w-10 h-10 border-4 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
//           </div>
//         ) : searchedApps.length === 0 ? (
           
//           <p className="text-center py-10 text-gray-600 text-lg font-medium">
//             <PageError></PageError>
//             <br />
//               <Link to='/' className="btn bg-gradient-to-r from-[#9F62F2] to-[#632EE3] text-white"> Show All</Link>
//           </p>
          
      
           
//         ) : (
//           <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 md:px-8 gap-5 pb-10">
//             {searchedApps.map((app) => (
//               <AllApps key={app.id} app={app}></AllApps>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Apps;



import React, { useEffect, useState } from "react";
import useApps from "../../Hooks/useApps";
import AllApps from "./AllApps";
import { IoSearchOutline } from "react-icons/io5";
import Loading from "../Shared/Loading";
import PageError from "./PageError";
import AppsDetails from "./AppsDetails";

const Apps = ({ urlId }) => {
  const { apps } = useApps();

  const [search, setSearch] = useState("");
  const [searchedApps, setSearchedApps] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [searchLoading, setSearchLoading] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchedApps(apps);
      setPageLoading(false);

      // যদি urlId থাকে এবং apps এ না থাকে
      if (urlId) {
        const found = apps.find((a) => String(a.id) === urlId);
        if (found) setSelectedAppId(urlId);
        else setSelectedAppId("error");
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [apps, urlId]);

  // Search filter
  useEffect(() => {
    if (search.trim() === "") {
      setSearchedApps(apps);
      return;
    }

    setSearchLoading(true);
    const timer = setTimeout(() => {
      const term = search.trim().toLowerCase();
      const filtered = apps.filter((app) =>
        app.title.toLowerCase().includes(term)
      );
      setSearchedApps(filtered);
      setSearchLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, [search, apps]);

  if (pageLoading) return <Loading />;

  // যদি URL থেকে ভুল id আসে
  if (selectedAppId === "error") {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <PageError />
        <button
          onClick={() => setSelectedAppId(null)}
          className="btn bg-gradient-to-r from-[#9F62F2] to-[#632EE3] text-white mt-4"
        >
          Back to All Apps
        </button>
      </div>
    );
  }

  // যদি কোনো app select করা হয়
  if (selectedAppId) {
    return (
      <AppsDetails
        appId={selectedAppId}
        apps={apps}
        goBack={() => setSelectedAppId(null)}
      />
    );
  }

  return (
    <div className="bg-[#d2d2d2a5] min-h-screen">
      <div className="text-center pt-20 pb-6">
        <h1 className="text-5xl font-bold p-2 pb-2">Our All Applications</h1>
        <p>Explore All Trending Apps on the Market developed by us</p>
      </div>

      <div className="my-10 max-w-7xl mx-auto">
        <div className="px-10 flex justify-between items-center">
          <h3 className="text-2xl font-semibold">
            ({searchedApps.length}) Apps Found
          </h3>
          <label className="flex items-center gap-2 border rounded-md bg-white p-2">
            <IoSearchOutline className="text-xl text-gray-600" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="search"
              placeholder="Search Apps..."
              className="outline-none bg-transparent"
            />
          </label>
        </div>

        {searchLoading ? (
          <div className="flex justify-center py-10">
            <div className="w-10 h-10 border-4 border-gray-300 rounded-full animate-spin border-t-blue-600"></div>
          </div>
        ) : searchedApps.length === 0 ? (
          <div className="flex flex-col items-center py-10 gap-4">
            <PageError />
          </div>
        ) : (
          <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 md:px-8 gap-5 pb-10">
            {searchedApps.map((app) => (
              <div
                key={app.id}
                onClick={() => setSelectedAppId(app.id)}
                className="cursor-pointer"
              >
                <AllApps app={app} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Apps;
