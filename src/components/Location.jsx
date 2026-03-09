import React from 'react'

const Location = ({url}) => {
  return (
    <div className='md:mt-[-120px] flex flex-col items-center w-full mt-6  mb-12'>
        <div className='w-[95%] md:w-[90%]'>
            <h2 className='text-[30px] md:text-[42px] font-arhivo font-bold mb-4'>Location</h2>
            <iframe 
              src={url}
              allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" 
              className='w-full h-[50vh] md:h-[70vh]' 
              width="600" height="450" 
              aria-hidden="false" tabIndex="0"
            ></iframe>
        </div>
    </div>
  )
}

export default Location