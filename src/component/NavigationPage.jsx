import React, { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import About from '../pages/About';
import Contact from '../pages/Contact';
import Cart from '../pages/Cart';
import DummyPages from './DummyPages';


const HomePage = React.lazy(() => import('../pages/Home'));

const NavigationPage = () => {
    return (
        <div>
            <Routes>
                <Route path='/' element={
                <Suspense fallback={<DummyPages/>}>
                    <HomePage/>
                </Suspense>
                }/>
                <Route path='/about' element={<About/>}/>
                <Route path='/contact' element={<Contact/>}/>
                <Route path='/cart' element={<Cart/>}/>
            </Routes>
        </div>
    );
};

export default NavigationPage;