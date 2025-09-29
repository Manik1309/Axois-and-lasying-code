import React, { useEffect, useState } from 'react';
import Card from '../component/Card';
import axios from 'axios';


const Home = () => {

  const [products, setProducts]=useState([])
  const [displayProduct, setDisplayProduct] =useState([])
  const [showingTopRated, setShowingTopRated] = useState(false)
  const [searchTerm, setSearchTerm] = useState('');


//   useEffect(()=>{
//     fetch('https://fakestoreapi.com/products')
//   .then(response => response.json())
//   .then(data => setProducts(data));
//   setProducts(showingTopRated)
//   },[])

    useEffect(()=>{
      //  console.log('Fetching data...');
        fetchData();
    },[searchTerm])

    // console.log('Rendering component...'+ searchTerm);

  const fetchData = async() =>{
    const response = await axios('https://fakestoreapi.com/products');
    console.log(response);

    setProducts(response.data);
    setDisplayProduct(response.data)

    console.log(response.data);
    // const data = await response.data();
    // setProducts(data);
    // setDisplayProduct(data)
  }

  const handleshowingTopRated = () =>{
    if(showingTopRated){
        setDisplayProduct(products)
        setShowingTopRated(false)
    }
    else{
         const showingTopRatedProducts = products.filter(product => product.rating && product.rating.rate >= 4);
        setDisplayProduct(showingTopRatedProducts)
        setShowingTopRated(true);
  }
    }

const handelSearch = () => {
  const filteredProducts = products.filter(product => {
    const titleMatch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const categoryMatch = product.category.toLowerCase().includes(searchTerm.toLowerCase());
    return titleMatch || categoryMatch;
  });
  setDisplayProduct(filteredProducts);
  setShowingTopRated(false);
}

  
//    console.log(searchTerm)
// console.log(showingTopRated)


    return (
        <div>
            {console.log(products)}
            <h1 className='text-black font-extrabold text-2xl m-2.5 ' >ALL Products</h1>
            <div className='flex'>
                <input className='border-2 border-black m-2.5 p-1 rounded-lg' type="text" placeholder='Search Your Products' 
                onChange={(e)=>{setSearchTerm(e.target.value)}} value= {searchTerm}  />
                
            <button className='border-2 border-black m-2.5 p-1 rounded-lg bg-gray-300 hover:bg-gray-400' onClick={handelSearch}  >Search</button>
            <button className='border-2 border-black m-2.5 p-1 rounded-lg bg-gray-300 hover:bg-gray-400' onClick={handleshowingTopRated}>{showingTopRated? 'Show All' : 'Top Rated'}</button>
            </div>
              
              <Card products={displayProduct} />
        </div>
    );
};

export default Home;