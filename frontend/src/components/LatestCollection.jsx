import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './productItem';

const LatestCollection = () => {
    const { products } = useContext(ShopContext);
    const [latestProducts, setlatestProducts] = useState([]);

    useEffect(() => {
        setlatestProducts(products.slice(0, 10));
    }, [products])

    // console.log("products in latestcollections:",products);
    // console.log("latestProducts in latestcollections: ",latestProducts);
    return (
        <div className='my-10' >
            <div className='text-center py-8 text-3xl' >
                <Title text1={"LATEST"} text2={"COLLECTION"}></Title>
                <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-grey-600'>
                    hi this is a Forever a Collection Model
                </p>
            </div>

            {/* Rendering Data */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg-grid-cols-5 gap-4 gap-y-6' >
                {
                    latestProducts.map((item, index) => (
                        <ProductItem key={index} id={item.id} image={item.image} name={item.name} price={item.price} />
                    ))
                }
            </div>
        </div>
    )
}

export default LatestCollection;