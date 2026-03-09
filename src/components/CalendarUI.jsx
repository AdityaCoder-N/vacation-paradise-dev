import React, { useState } from 'react';
import usePricingLogic from '../hooks/usePricingLogic';

const CalendarUI = ({ 
  dates = [],
  hotelName = ''
}) => {
  const [date, setDate] = useState(new Date());
  const { pricing, getPriceForDate } = usePricingLogic(hotelName);
  const changeMonth = (amount) => {
    setDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(newDate.getMonth() + amount);
      return newDate;
    });
  };

  const getMonthYear = () => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    return `${month} ${year}`;
  };

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = () => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const renderCalendarDays = () => {
    const firstDay = getFirstDayOfMonth();
    const totalDays = getDaysInMonth(date.getMonth(), date.getFullYear());
    const days = [];
    
    // Filter out dates that are before today since they're already marked as unavailable
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const futureDates = dates.filter(d => {
      const dateObj = new Date(d.date);
      dateObj.setHours(0, 0, 0, 0);
      return dateObj >= today;
    });
  
    // Add empty placeholders for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div className="empty-day" key={`empty-${i}`}></div>);
    }
  
    // Add numbered days for the month
    for (let i = 1; i <= totalDays; i++) {
      const currentDate = new Date(date.getFullYear(), date.getMonth(), i);
      const isBeforeToday = currentDate < new Date();
      
      const normalizedCurrentDate = new Date(currentDate.setHours(0, 0, 0, 0));
      const bookedDate = futureDates.find(d => {
        const normalizedBookedDate = new Date(new Date(d.date).setHours(0, 0, 0, 0));
        return normalizedBookedDate.getTime() === normalizedCurrentDate.getTime();
      });
      
      const isBooked = bookedDate ? bookedDate.booked : false;
      const price = getPriceForDate(currentDate);
  
      days.push(
        <div
          className={`bg-white border border-zinc-400 cursor-pointer flex flex-col items-center gap-2 py-4 calendar-day ${isBooked || isBeforeToday  ? 'bg-zinc-200' : ''}`}
          key={`day-${i}`}
        >
          <p className={isBooked || isBeforeToday ? 'line-through font-semibold' : 'font-semibold'}>{i}</p>
          <p className={`w-fit h-fit text-xs md:text-sm ${isBooked ? 'line-through' : ''}`}>${price}</p>
        </div>
      );
    }
    return days;
  };

  return (
    <div className='bg-[#E9F3F6] relative w-full flex items-center justify-center'>

        <div className='w-full'>
          <div className="flex items-center justify-between">
            <button onClick={() => changeMonth(-1)}>&#9664;</button>
            <span>{getMonthYear()}</span>
            <button onClick={() => changeMonth(1)}>&#9654;</button>
          </div>
          <div className="mt-4">
            <div className='grid grid-cols-7 text-center'>
              <div className="font-semibold">Sun</div>
              <div className="font-semibold">Mon</div>
              <div className="font-semibold">Tue</div>
              <div className="font-semibold">Wed</div>
              <div className="font-semibold">Thu</div>
              <div className="font-semibold">Fri</div>
              <div className="font-semibold">Sat</div>
            </div>
            <div className="mt-4 grid grid-cols-7 text-center text-sm md:text-base">
              
              {renderCalendarDays()}
            </div>
          </div>
        </div>
      
    </div>
  );
};

export default CalendarUI;
