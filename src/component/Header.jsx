import React from 'react';
import { Link } from 'react-router-dom';


const Header = () => {
    return (
        <div className=' bg-black flex justify-between p-4'>
            <div className='flex gap-2'> 
                <Link to='/'> < img className='h-15 w-15 rounded-3xl' src="public/logo.png" alt="Logo" />
                </Link>
                <h1 className='text-white font-extrabold text-center p-4 text-xl'></h1>
            </div>
            <div className=' text-white font-bold text-center p-4'>
                <ul className='flex gap-4'>
                   <Link to='/'><li>Home</li></Link> 
                   <Link to='/cart'> <li>Cart</li></Link> 
                   <Link to ='/about'><li>About</li></Link> 
                   <Link to ='/contact'><li>Contact</li></Link> 
                </ul>
            </div>
        </div>
    );
};

export default Header;