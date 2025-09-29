import React from 'react';

const DummyCard = () => {
    return (
        <div>
            <div className=' mt-4 bg-gray-200 h-70 w-65'> 
                <div className=' bg-gray-300 h-35 w-full mb-2'></div> 
                <div className='bg-gray-300 h-2 w-50 mb-5'></div>
                <div className='bg-gray-300 h-2 w-40 mb-5'></div>            
                <div className='bg-gray-300 h-2 w-30 mb-5'></div>  
            </div>
            <div className='bg-gray-400 h-10 w-65'></div>

        </div>
    );
};

export default DummyCard;