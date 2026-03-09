import React from 'react'

const TopBanner = ({bannerContent}) => {
  return (
    <>
    <div className="py-14"></div>
    <div className='bg-[#D35A26] Z-50 text-white w-full h-full py-4 flex flex-col items-center'>
        <p className='w-[90%] text-[16px] md:text-[20px] flex items-center justify-center text-center gap-2'>

          <marquee direction="left"> <span className='font-semibold'>10% off nightly rate!</span>
            <span className='ml-1'>
              {bannerContent}
            </span>
          </marquee>
          
        </p>
    </div>
    </>
  )
}

export default TopBanner