import Header from '@/components/Header';
import React, { useContext } from 'react'
import { assests } from "../../public/assests/assests";
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import StoreContext from '@/context/StoreContext';

const Business_needs = () => {
  const {topSelling} = useContext(StoreContext) || {};
  return (
    <>
            <Header/>
            <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
            <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          SHOP BY BUSINESS NEEDS
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {topSelling.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        </div>
        <Footer/>
        
    </>
  )
}

export default Business_needs;
