import React from 'react';
import logo from "../../assets/logo.png"
import { Link } from 'react-router';
import { FaFacebookSquare, FaLinkedin, FaTwitter } from 'react-icons/fa';


const Footer = () => {
    return (
       <footer className='bg-[rgba(0,0,0,1)]'>
      <div className='max-w-7xl mx-auto'>
          <div className='flex justify-between  py-7 items-center'>
           <div>
                <Link to={'/'} className='flex items-center'>
                    <img className='w-[30px] h-[30px]' src={logo} alt="" />
                     <a className=" text-[20px] font-semibold bg-gradient-to-r text-white">HERO.IO</a>
                </Link>
           </div>
            <div className='text-white'>
                <h4 className='pb-3'>Social Links</h4>
                <div className='flex gap-2'>
                    <a href="https://www.facebook.com/"><FaFacebookSquare  className='w-[20px] h-[20px]'/></a>
                    <a href="https://www.linkedin.com/"><FaLinkedin  className='w-[20px] h-[20px]'/></a>
                    <a href="https://x.com/?lang=en"><FaTwitter  className='w-[20px] h-[20px]'/></a>
                </div>
            </div>
        </div>

        <div className='pb-5'>
            <aside className='text-white flex justify-center'>
                <p>Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd</p>
            </aside>
         </div>

      </div>

       
       </footer>
    );
};

export default Footer;