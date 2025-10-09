import React from 'react';
import { useLoaderData } from 'react-router';

const AllApps = () => {

    const appsData = useLoaderData()
    console.log(appsData)

    return (
        <div>

            <h2>Trending Apps</h2>

            {
                appsData.map(app =>  <h1>{app.title}</h1>)
            }
           
        </div>
    );
};

export default AllApps;