import React from 'react';
import Banner from './Banner';
import TrandingApps from './TrandingApps';
import { useLoaderData } from 'react-router';


const Home = () => {

    
     const appsData = useLoaderData()
    console.log(appsData)

    return (
        <div className='bg-[#d2d2d2a5]'>
           <Banner></Banner>
           {/* <TrandingApps></TrandingApps> */}

           <div className='text-center pt-5'>
                <h1 className='text-5xl font-bold p-2 pb-2'>Loading Apps</h1>
                <p>Explore All Trending Apps on the Market developed by us</p>
           </div>

            <div className='grid grid-cols-4 gap-5 max-w-7xl mx-auto'>      
                {
                    appsData.map(app =>(<TrandingApps key={app.id} app={app}></TrandingApps>))
                }
            </div>
          
        </div>
    );
};

export default Home;