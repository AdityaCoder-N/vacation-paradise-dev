
import React, { useState } from 'react'

const HomeContactForm = () => {

  const host = "https://airbnb-paak.onrender.com";
  const [formData,setFormData] = useState({name:'',email:'',phoneno:'',message:''})

  const onchange = (e)=>{
    setFormData({...formData,[e.target.name]:e.target.value});
  }

  const onsubmit=async(e)=>{
    e.preventDefault();

    const res = await fetch(`${host}/enquiry/send-enquiry`,{
      body:JSON.stringify({...formData}),
      headers:{
        'Content-Type':"application/json"
      },
      method:'POST'
    });

    if(res.ok){
      alert('Details Sent Succesfully!');

      setFormData({
        name:'',
        email:'',
        phoneno:'',
        message:''
      });
    }
    else{
      alert('Something went wrong! Please try again later.');
    }
  }

  return (
    <main className='w-full flex flex-col justify-center items-center lg:max-w-[1536px] font-semibold bg-[#CAE2E9] p-4 md:p-8 md:py-12'>
        <div className='w-[100%] md:w-[90%]'>
          <h1 className='w-fit font-bartleen font-black text-[40px] leading-[50px] md:text-[80px] md:leading-[90px] md:mt-0 mt-6'>
            Contact us
          </h1>
          <p className='text-xl md:mt-4 font-archivo'>Feel free to reach out to us for any kind of queries!</p>
          <form className='md:mt-8 mt-4 w-full' onSubmit={onsubmit}>
            <div className='w-full flex gap-4 flex-col md:flex-row'>
                <div className='flex w-full md:w-[33%] flex-col gap-2 md:mt-0 mt-2'>
                  <label htmlFor="" className='text-xl font-arhivo'>Your Name</label>
                  <input type="text" className='rounded-[10px] outline-none py-4 px-4' onChange={onchange} required value={formData.name} name='name'/>
                </div>
                <div className='flex w-full md:w-[33%] flex-col gap-2 md:mt-0 mt-2'>
                  <label htmlFor="" className='text-xl font-arhivo'>Your Mobile No.</label>
                  <input type="text" className='rounded-[10px] outline-none py-4 px-4' onChange={onchange} required value={formData.phoneno} name='phoneno'/>
                </div>
                <div className='flex w-full md:w-[33%] flex-col gap-2 md:mt-0 mt-2'>
                  <label htmlFor="" className='text-xl font-arhivo'>Your Email</label>
                  <input type="email" className='rounded-[10px] outline-none py-4 px-4'  onChange={onchange} value={formData.email} name='email'/>
                </div>
            </div>
            
            <div className='flex flex-col gap-2  mt-2 lg:mt-4'>
              <label htmlFor="" className='text-xl font-arhivo'>Message / Inquiry</label>
              <textarea type="text" className='rounded-[10px] outline-none py-4 px-4 resize-none w-full' onChange={onchange} required value={formData.message} name='message'/>
            </div>

            <button id='anchor' className='bg-[#0C7D55] font-arhivo text-white py-2 px-8 rounded-[40px] border-none text-xl w-fit mt-4' type='submit'>Submit</button>
          </form>
        </div>
    </main>
  )
}

export default HomeContactForm