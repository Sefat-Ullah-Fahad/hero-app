import React from 'react';
import Navbar from '../Navigation/Navbar';
import Footer from '../Navigation/Footer';
import { Outlet } from 'react-router';
import Home from '../Pages/Home';
import Apps from '../Pages/Apps';
import Installation from '../Pages/Installation';

const Roots = () => {
    return (
        <div>
            <Navbar></Navbar>
                <Outlet>
                    <Home></Home>
                    <Apps></Apps>
                    <Installation></Installation>
                </Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Roots;