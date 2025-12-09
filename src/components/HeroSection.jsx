import React from 'react'
import bannerImg from '../assets/banner/banner-img.png'
import ButtonRounded from './button/ButtonRounded'

function HeroSection() {
  return (
    <div className='container mx-auto '>
       <div className='grid md:grid-cols-2 grid-cols-1 gap-8 md:py-24 py-8'>
        <div>
            <h4 className='text-xl font-bold text-red '>Welcome to INDEPENDENCE MOBILITY</h4>
            <h1 className='md:text-[52px] text-2xl font-bold text-bg-main'>WE ARE HERE TO MAKE YOU INDEPENDENT</h1>
            <p className='font-normal text-base text-black'>Free shipping on all your order. we deliver, you enjoy</p>
            <div  className='md:mt-8 mt-4'>
            <ButtonRounded title="Shop Now" />
            </div>
        </div>
      <div className='w-auto'>
        <img src={bannerImg} className='w-100' alt="" />
      </div>
      </div>
    </div>
  )
}

export default HeroSection
