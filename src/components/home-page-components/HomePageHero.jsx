import React from 'react'
import homeHero from '../../assets/home.png';

const HomePageHero = () => {
  return (
    <div id='home' className='w-full h-[500px] md:h-[600px] lg:h-[600px] flex flex-col items-center relative'>
        <img src={homeHero} alt="Lake Paradise Home" className='h-[500px] md:h-full w-full object-cover brightness-[85%]'/>

        <div className='z-10 flex flex-col gap-4 md:gap-6 lg:gap-6 text-white absolute bottom-[3%] md:bottom-[4%] lg:bottom-[7%] left-[5%] w-[70%] lg:w-[50%] '>
            <h1 className='font-bartleen text-[70px]   md:text-[110px]  leading-[90px] md:leading-[158px]'>
                Vacation Paradise
            </h1> 
            <p className='text-[16px] md:text-[24px] font-arhivo'>
                Discover your perfect getaway at our handpicked vacation destinations. Find your ideal retreat and create unforgettable memories.
            </p>
        </div>
    </div>
  )
}

export default HomePageHero