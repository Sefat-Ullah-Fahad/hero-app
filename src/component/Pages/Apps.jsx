import React, { useState } from "react";
import useApps from "../../Hooks/useApps";
import { MdDownload } from "react-icons/md";
import { FaStar } from "react-icons/fa";
import AllApps from "./AllApps";
import { IoSearchOutline } from "react-icons/io5";
import { Link } from "react-router";

const Apps = () => {
  const { apps } = useApps();

    const [search, setSearch] = useState('')

    const term = search.trim().toLocaleLowerCase()

  const searchedApps = term? apps.filter(app => app.title.toLocaleLowerCase().includes(term)) : apps





  return (
    <div className="bg-[#d2d2d2a5]">
      <div className="text-center pt-20 pb-6">
        <h1 className="text-5xl font-bold p-2 pb-2">Our All Applications</h1>
        <p>Explore All Trending Apps on the Market developed by us</p>
      </div>

      <div className="my-10 max-w-7xl mx-auto">
        <div className="px-10 flex justify-between">
          <h3 className="text-2xl font-semibold">({searchedApps.length})Apps Founds</h3>
          <label className="input">
            <IoSearchOutline />
            <input value={search} onChange={(e) => setSearch(e.target.value)}  type='search'  placeholder="  Search Apps" />
          </label>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 md:px-8 gap-5  pb-10 ">
          {apps &&
            searchedApps.map((app) => <AllApps key={app.id} app={app}></AllApps>)
            }
        </div>
      </div>
    </div>
  );
};

export default Apps;
