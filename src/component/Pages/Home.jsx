import React from 'react';
import Banner from './Banner';
import TrandingApps from './TrandingApps';
import { Link,  } from 'react-router';
import useApps from '../../Hooks/useApps';
import Loading from '../Shared/Loading';


const Home = () => {

    
    //  const appsData = useLoaderData()

    // loading, error

     const {apps, loading } = useApps()
    const allAppsData = apps.slice(0, 8)

    return (
        <div className='bg-[#d2d2d2a5]'>
           <Banner></Banner>
           {/* <TrandingApps></TrandingApps> */}

           <div className='text-center pt-5'>
                <h1 className='text-5xl font-bold p-2 pb-2'>Trending Apps</h1>
                <p>Explore All Trending Apps on the Market developed by us</p>
           </div>



                {
                    loading? <Loading></Loading> : <div className='grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 md:px-8 gap-5 max-w-7xl mx-auto pb-10'>      
                {
                    allAppsData.map(app =>(<TrandingApps key={app.id} app={app}></TrandingApps>))
                }
            </div>
                }



                <div className="text-center pb-20">
                    <Link to='/apps' className="btn bg-gradient-to-r from-[#9F62F2] to-[#632EE3] text-white"> Show All</Link>
                </div>
          
          
        </div>
    );
};

export default Home;