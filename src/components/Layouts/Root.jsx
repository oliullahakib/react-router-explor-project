import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { Outlet, useNavigation } from 'react-router';
import { CartContext } from '../Context/CartContaxt';
import { ToastContainer } from 'react-toastify';
import Loding from '../Loding';
const Root = () => {
    const navigation = useNavigation()
    console.log(navigation)
    const [cart, setCart] = useState([])
    return (
        <>
            {
                navigation.state === "loading" ? <Loding/> : <CartContext value={{ cart, setCart }}>

                    <Navbar />
                    <div className='min-h-[calc(100vh-285px)]'>
                        <Outlet />
                    </div>
                    <Footer />
                    <ToastContainer />
                </CartContext>
            }
        </>
    );
};

export default Root;