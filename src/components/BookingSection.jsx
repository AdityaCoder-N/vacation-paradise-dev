import React, { useState, useEffect } from 'react';
import CalendarUI from './CalendarUI';
import person from '../assets/person.svg'
import child from '../assets/child.svg'


const BookingSection = ({hotelName, hotelUrl}) => {

  const host = 'https://airbnb-paak.onrender.com';

  const [formData, setFormData] = useState({
    date: '',
    checkinDate: '',
    checkoutDate: '',
    promoCode: '',
    phoneNumber: '',
    adults: '1',
    children: '0',
    message: '',
    email:'',
    name:''
  });

  // Hotel data states
  const [hotelData, setHotelData] = useState(null);
  const [dates, setDates] = useState([]);
  const [defaultPrice, setDefaultPrice] = useState(hotelName === "Lake Paradise" ? 150 : 300); // Default prices if API doesn't provide
  const [calendarLink, setCalendarLink] = useState('');
  const [weekdayPeakPrice, setWeekdayPeakPrice] = useState(0);
  const [weekendPeakPrice, setWeekendPeakPrice] = useState(0);
  const [weekdayNonPeakPrice, setWeekdayNonPeakPrice] = useState(0);
  const [weekendNonPeakPrice, setWeekendNonPeakPrice] = useState(0);
  
  // pricing states
  const [propertyCost, setPropertyCost] = useState(0);
  const [cleaningFee, setCleaningFee] = useState(0);
  const [taxes, setTaxes] = useState(0);
  const [totalCostToUser, setTotalCostToUser] = useState(0);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const today = new Date();
    const checkinDate = new Date(formData.checkinDate);
    const checkoutDate = new Date(formData.checkoutDate);

    if (formData.phoneNumber.length < 10)
    {
      alert('Please enter valid Phone number');
      return;
    }
     if (!formData.checkinDate || !formData.checkoutDate) {
      alert('Please select check-in and check-out dates.');
      return;
    }

    if (checkinDate < today) {
      alert('Check-in date should be today or later.');
      return;
    }

    if (checkoutDate <= checkinDate) {
      alert('Checkout date should be after check-in date.');
      return;
    }
    
    const res = await fetch(`${host}/messages/send-message`,{
      body:JSON.stringify({...formData}),
      headers:{
        'Content-Type':"application/json"
      },
      method:'POST'
    });
    const data = await res.json();

    if(res.ok){
      alert('Details Sent Succesfully!');

      setFormData({
        hotelName: hotelName,
        date: '',
        checkinDate: '',
        checkoutDate: '',
        promoCode: '',
        phoneNumber: '',
        adults: '1',
        children: '0',
        message: '',
        email:'',
        name:''
      });
    }
    else{
      alert('Something went wrong! Please try again later.');
    }
  };

  const fetchHotelData = async () => {
    try {
      if (!hotelUrl) {
        console.error('hotelUrl prop is required');
        return;
      }
      const res = await fetch(`${host}/airbnb/get-airbnb/${hotelUrl}`);
      const json = await res.json();
      
      if (json.success && json.airbnb) {
        const airbnb = json.airbnb;
        console.log('Fetched hotel data:', airbnb);
        // Update all states from the response
        setHotelData(airbnb);
        setDates(airbnb.dates || []);
        setDefaultPrice(Number(airbnb.weekdayPeakPrice) || 150);
        setCalendarLink(airbnb.calendarLink || '');
        setWeekdayPeakPrice(Number(airbnb.weekdayPeakPrice) || 0);
        setWeekendPeakPrice(Number(airbnb.weekendPeakPrice) || 0);
        setWeekdayNonPeakPrice(Number(airbnb.weekdayNonPeakPrice) || 0);
        setWeekendNonPeakPrice(Number(airbnb.weekendNonPeakPrice) || 0);
      }
    } catch (err) {
      console.error('Error fetching hotel data:', err);
    }
  };

  useEffect(() => {
    fetchHotelData();
  }, []);

  // Calculate total property cost based on selected dates
  const calculateTotalPropertyCost = (checkinStr, checkoutStr) => {
    if (!checkinStr || !checkoutStr) {
      setPropertyCost(0);
      setCleaningFee(0);
      setTaxes(0);
      setTotalCostToUser(0);
      return;
    }

    const checkin = new Date(checkinStr);
    const checkout = new Date(checkoutStr);
    if (checkout <= checkin) {
      setPropertyCost(0);
      setCleaningFee(0);
      setTaxes(0);
      setTotalCostToUser(0);
      return;
    }

    let total = 0;
    for (let d = new Date(checkin); d < checkout; d.setDate(d.getDate() + 1)) {
      const normalized = new Date(d).setHours(0,0,0,0);
      const dayObj = dates.find(dt => {
        const nd = new Date(dt.date).setHours(0,0,0,0);
        return nd === normalized;
      });
      const priceForDay = dayObj && dayObj.price !== undefined ? Number(dayObj.price) : Number(defaultPrice || 0);
      total += Number(priceForDay || 0);
    }

    setPropertyCost(total);

    // Derive cleaning fee and taxes from property cost. These rates are project-specific
    // defaults — adjust if API provides explicit values.
    const derivedCleaningFee = Math.round(total * 0.05); // 5% cleaning fee
    const derivedTaxes = Math.round(total * 0.12); // 12% taxes

    setCleaningFee(derivedCleaningFee);
    setTaxes(derivedTaxes);
    setTotalCostToUser(total + derivedCleaningFee + derivedTaxes);
  };

  // Recalculate costs when checkin/checkout change
  useEffect(() => {
    calculateTotalPropertyCost(formData.checkinDate, formData.checkoutDate);
  }, [formData.checkinDate, formData.checkoutDate, dates, defaultPrice]);

  return (
    <div id='book' className='w-full flex flex-col items-center mb-8 md:mb-12'>
      <div className='w-[100%] md:w-[100%] flex flex-col bg-[#E9F3F6] p-4 md:p-8 '>

        <div className='flex flex-col font-archivo text-center'>
          <h1 className='leading-[38px] md:leading-normal text-[30px] md:text-[42px] font-bold'>Book the Paradise</h1>
          <p className='font-light text-[16px] md:text-[24px]'>Discover the perfect space for you!</p>
        </div>

        <form className='flex flex-col w-full' onSubmit={handleSubmit}>

          <div className='block mac:flex md:gap-8 lg:gap-12 mt-8 relative'>
            <div className='w-full mac:w-[60%] flex flex-col gap-6'>
              <CalendarUI dates={dates} defaultPrice={defaultPrice} />
              
              {/* Message Section - hidden on mobile, shown on desktop */}
              <div className='hidden mac:flex flex-col gap-2 flex-1'>
                <label htmlFor="message" className='w-full font-semibold text-lg'>Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className='bg-white p-2 py-4 rounded-xl w-full font-semibold text-lg flex-1 resize-none'
                ></textarea>
              </div>
            </div>
            <div className='w-full mac:w-[40%] mt-6 md:mt-0 flex flex-col justify-between gap-4 md:gap-0'>

              <div className='flex items-center gap-2'>
                <div className='w-full flex flex-col gap-2'>
                  <label htmlFor="checkinDate" className='w-full font-semibold text-lg'>Check-in Date *</label>
                  <input
                    type="date"
                    id="checkinDate"
                    name="checkinDate"
                    value={formData.checkinDate}
                    onChange={handleChange}
                    className='bg-white p-2 py-4 rounded-xl mt-1 mb-3 w-full font-semibold text-lg'
                    required
                  />
                </div>
                <div className='w-full flex flex-col gap-2'>
                  <label htmlFor="checkoutDate" className='w-full font-semibold text-lg'>Checkout Date *</label>
                  <input
                    type="date"
                    id="checkoutDate"
                    name="checkoutDate"
                    value={formData.checkoutDate}
                    onChange={handleChange}
                    className='bg-white p-2 py-4 rounded-xl mt-1 mb-3 w-full font-semibold text-lg'
                    required
                  />
                </div>

              </div>
              <div className='flex items-center gap-2'>
                <div className='w-full flex flex-col gap-2'>
                  <label htmlFor="adults"  className='w-full font-semibold text-lg'>Adults</label>
                  <div className='mt-1 mb-3 w-full flex items-center gap-2 bg-white rounded-xl px-3 h-full'>
                    <img src={person} alt="" className='h-5 w-5'/>
                    <select
                      id="adults"
                      name="adults"
                      value={formData.adults}
                      onChange={handleChange}
                      className='bg-white p-2 rounded-xl  w-full font-semibold text-lg py-4'
                      required
                    >
                      {[...Array(7)].map((_, index) => (
                        <option key={index + 1} value={index + 1}>{index + 1}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className='w-full flex flex-col gap-1 md:gap-2'>

                  <label htmlFor="Person" className='w-full font-semibold text-lg'>Children</label>
                  <div className='mt-1 mb-3 w-full flex items-center gap-2 bg-white rounded-xl px-3 h-full'>
                    <img src={child} alt="" className='h-5 w-5'/>
                    <select
                      id="children"
                      name="children"
                      value={formData.children}
                      onChange={handleChange}
                      className=' bg-white p-2 rounded-xl  w-full font-semibold text-lg py-4'
                      required
                    >
                      {[...Array(7)].map((_, index) => (
                        <option key={index + 1} value={index + 1}>{index + 1}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className='flex items-center gap-2'>

                <div className='w-full flex flex-col gap-2'>
                  <label htmlFor="name" className='w-full font-semibold text-lg'>Your Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder='e.g. John Doe'
                    value={formData.name}
                    onChange={handleChange}
                    className='bg-white p-2 py-4 rounded-xl mt-1 mb-3 w-full font-semibold text-lg'
                    required
                  />
                </div>
                <div className='w-full flex flex-col gap-2'>
                  <label htmlFor="checkoutDate" className='w-full font-semibold text-lg'>Your Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className='bg-white p-2 py-4 rounded-xl mt-1 mb-3 w-full font-semibold text-lg'
                    required
                    placeholder='eg@gmail.com'
                  />
                </div>
              </div>

              <div className='flex items-center gap-2'>
                <div className='w-full flex flex-col gap-2'>
                  <label htmlFor="phoneNumber" className='w-full font-semibold text-lg'>Phone Number *</label>
                  <input
                      type="text"
                      id="phoneNumber"
                      name="phoneNumber"
                      placeholder='Enter Phone No.'
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className='bg-white p-2 py-4 rounded-xl mt-1 mb-3 w-full font-semibold text-lg'
                      required
                    />
                </div>
                <div className='flex flex-col gap-2 w-full'>
                  <label htmlFor="country" className='w-full font-semibold text-base lg:text-lg'>Promo Code (if any)</label>
                  <input
                    id="promoCode"
                    name="promoCode"
                    value={formData.promoCode}
                    onChange={handleChange}
                    placeholder="Enter Promo Code"
                    className='bg-white p-2 py-4 rounded-xl mt-1 mb-3 w-full font-semibold text-lg'
                    type='text'
                  /> 
                </div>
              </div>

              {/* Total Cost Section */}
              <div className='w-full bg-white rounded-xl p-4 md:p-6 mt-4'>
                <h3 className='font-semibold text-lg mb-4'>Total Cost</h3>
                
                <div className='flex flex-col gap-3'>
                  {/* Check-in and Checkout Dates */}
                  <div className='flex justify-between items-center pb-3 border-b border-zinc-200'>
                    <span className='text-zinc-600'>Check-in Date:</span>
                    <span className='font-semibold'>{formData.checkinDate || 'Not selected'}</span>
                  </div>
                  <div className='flex justify-between items-center pb-3 border-b border-zinc-200'>
                    <span className='text-zinc-600'>Check-out Date:</span>
                    <span className='font-semibold'>{formData.checkoutDate || 'Not selected'}</span>
                  </div>

                  {/* Property Cost */}
                  <div className='flex justify-between items-center pb-3 border-b border-zinc-200'>
                    <span className='text-zinc-600'>Property Cost:</span>
                    <span className='font-semibold'>${propertyCost.toFixed(2)}</span>
                  </div>

                  {/* Cleaning Fee */}
                  <div className='flex justify-between items-center pb-3 border-b border-zinc-200'>
                    <span className='text-zinc-600'>Cleaning Fee (5%):</span>
                    <span className='font-semibold'>${cleaningFee.toFixed(2)}</span>
                  </div>

                  {/* Taxes */}
                  <div className='flex justify-between items-center pb-3 border-b border-zinc-200'>
                    <span className='text-zinc-600'>Taxes (12%):</span>
                    <span className='font-semibold'>${taxes.toFixed(2)}</span>
                  </div>

                  {/* Final Total */}
                  <div className='flex justify-between items-center pt-2 bg-gradient-to-r from-blue-50 to-blue-100 p-3 rounded-lg'>
                    <span className='text-lg font-bold text-zinc-800'>Final Total:</span>
                    <span className='text-xl font-bold text-[#2637D3]'>${totalCostToUser.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Message Section - shown on mobile only, above button */}
              <div className='mac:hidden flex flex-col gap-2'>
                <label htmlFor="message" className='w-full font-semibold text-lg'>Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className='bg-white p-2 py-4 rounded-xl w-full font-semibold text-lg'
                  rows="3"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button type="submit" className='bg-[#2637D3] p-4 text-white text-lg font-semibold rounded-xl w-full mt-4'>
                Check Availability
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingSection;
