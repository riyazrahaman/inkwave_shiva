import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import StoreContext from '@/context/StoreContext';
import React, { useContext } from 'react'
const Stationery = () => {
  const {stationary} = useContext(StoreContext) || {};
  return (
    <>
      <Header/>
      <div className="max-w-[1440px] mx-auto px-4 md:px-20 py-12 md:py-16">
      <h2 className="font-['Integral_CF'] text-3xl md:text-5xl font-bold text-center mb-12 md:mb-14">
          CUSTOM STATIONERY
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-8">
          {stationary.map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
        </div>
        <Footer/>
    </>
  )
}

export default Stationery;
