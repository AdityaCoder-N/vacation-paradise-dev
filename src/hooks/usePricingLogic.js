import { useCallback, useMemo } from 'react';

const usePricingLogic = (hotelName) => {
  // Define pricing based on hotel name
  const pricing = useMemo(() => {
    if (hotelName === "Lake Paradise") {
      return {
        weekdayPeakPrice: 275,
        weekendPeakPrice: 290,
        weekdayNonPeakPrice: 250,
        weekendNonPeakPrice: 275
      };
    } else if (hotelName === "Beach Paradise") {
      return {
        weekdayPeakPrice: 300,
        weekendPeakPrice: 325,
        weekdayNonPeakPrice: 250,
        weekendNonPeakPrice: 275
      };
    } else {
      // Default pricing
      return {
        weekdayPeakPrice: 250,
        weekendPeakPrice: 275,
        weekdayNonPeakPrice: 250,
        weekendNonPeakPrice: 250
      };
    }
  }, [hotelName]);

  const isPeakSeasonDate = useCallback((currentDate) => {
    const month = currentDate.getMonth(); // 0-11
    const day = currentDate.getDate();

    if (hotelName === "Beach Paradise") {
      // Peak season for Beach Paradise: April 15 - Aug 30
      // April (month 3) from 15th onwards
      if (month === 3 && day >= 15) return true;
      // May, June, July (months 4, 5, 6)
      if (month >= 4 && month <= 6) return true;
      // August (month 7) up to 30th
      if (month === 7 && day <= 30) return true;
    } else if (hotelName === "Lake Paradise") {
      // Peak season for Lake Paradise: April 15 - Oct 15
      // April (month 3) from 15th onwards
      if (month === 3 && day >= 15) return true;
      // May, June, July, August, September (months 4, 5, 6, 7, 8)
      if (month >= 4 && month <= 8) return true;
      // October (month 9) up to 15th
      if (month === 9 && day <= 15) return true;
    }

    return false;
  }, [hotelName]);

  const isWeekend = useCallback((currentDate) => {
    const dayOfWeek = currentDate.getDay();
    return dayOfWeek === 0 || dayOfWeek === 6; // 0 = Sunday, 6 = Saturday
  }, []);

  const getPriceForDate = useCallback((currentDate) => {
    if (isPeakSeasonDate(currentDate)) {
      if (isWeekend(currentDate)) {
        return pricing.weekendPeakPrice;
      } else {
        return pricing.weekdayPeakPrice;
      }
    } else {
      if (isWeekend(currentDate)) {
        return pricing.weekendNonPeakPrice;
      } else {
        return pricing.weekdayNonPeakPrice;
      }
    }
  }, [isPeakSeasonDate, isWeekend, pricing]);

  return {
    pricing,
    isPeakSeasonDate,
    isWeekend,
    getPriceForDate
  };
};

export default usePricingLogic;