import { useState, useEffect } from 'react'
import '../App.css'
import { Navbar } from '../components/Navbar'
import TopBanner from '../components/TopBanner'
import HeroSection from '../components/HeroSection'
import About from '../components/About'
import Amenities from '../components/Amenities'
import RoomImages from '../components/RoomImages'
import Location from '../components/Location'
import Footer from '../components/Footer'
import BottomBanner from '../components/BottomBanner'
import Features from '../components/Features'
import BookingSection from '../components/BookingSection'
import ImageCarousel from '../components/ImageCarousel'
import BottomText from '../components/BottomText'
import BackButton from '../components/BackButton'

import Loader from '../components/Loader'

function LakeParadisePage() {
  const [loading, setLoading] = useState(true);

  const footerItems = [
    {
      item:"About Us",
      id:"about"
    },
    {
      item:"Amenities",
      id:"amenties"
    },
    {
      item:"Contact",
      id:"book"
    },
  ]
  useEffect(() => {
    // Simulate page load time
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
  
  const imageCarouselData = [
    {
      img: "http://res.cloudinary.com/dh6zjine0/image/upload/v1713787225/upload/bomrlgyoodwdrgleapye.png",
      title: "Main Back Patio",
    },
    {
      img: "http://res.cloudinary.com/dh6zjine0/image/upload/v1713787224/upload/ywjv37ikqij7era7ujyo.png",
      title: "Front Patio",
    },
    {
      img: "http://res.cloudinary.com/dh6zjine0/image/upload/v1713787224/upload/setxnjtkw5lhq745inwf.png",
      title: "Master Bedroom",
    },
    {
      img: "http://res.cloudinary.com/dh6zjine0/image/upload/v1713787224/upload/dptvhsr4xjxqqx1nue4t.png",
      title: "Outdoor Dining",
    }
  ]

  if (loading) {
    return <div className='flex w-full min-h-[100vh] items-center justify-center'>
      <div className='flex w-full relative gap-4 items-center'>
        <Loader/>
        <p className='mt-32 md:mt-24 text-center text-lg absolute left-1/2 -translate-x-1/2'>
        Cleaning Up the Rooms...
        </p>
      </div>
    </div>;
  }

  return (
    <div className='relative w-full flex flex-col justify-center items-center'>
      <Navbar logoNameFirst={"Lake"} logoNameSecond={"Paradise"}/>
      <TopBanner bannerContent={"Cozy Lake House to RELAX & UNWIND! Fishing, Deck, Fireplace, Dock, Kayaks & Pet Friendly"}/>
      <HeroSection propertyName="Lake Paradise" propertyDescription="Escape to Tranquil Waters at Our Lakefront Paradise on Lake Wedowee" heroImage = {"http://res.cloudinary.com/dh6zjine0/image/upload/v1713786591/upload/dmnyalizwycl48dfy98t.png"}/>
      <About propertyContent={"lake"} aboutImage={"http://res.cloudinary.com/dh6zjine0/image/upload/v1713786608/upload/gzeotn4q0vartrz6ewjf.png"}/>
      <Amenities/>
      
      <ImageCarousel hotelImages = {imageCarouselData}/>
      <BookingSection hotelName = "Lake Paradise" hotelUrl="lake-paradise"/>
      <BottomBanner bottomBanner={"http://res.cloudinary.com/dh6zjine0/image/upload/v1713786660/upload/robq1qxxh7d9sriq3j9v.png"}/>
      <Features/>

      <Location url="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d74423.4250273044!2d-85.56791980490794!3d33.357596067950155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzPCsDIyJzIwLjUiTiA4NcKwMzAnNDIuNCJX!5e0!3m2!1sen!2sin!4v1714479841377!5m2!1sen!2sin"/>
      <BottomText/>

      <Footer 
        logoNameFirst={"Lake"}
        logoNameSecond={"Paradise"}
        footerDescription={"Escape to Tranquil Waters at Our Lakefront Paradise on Lake Wedowee"}
        footerItems={footerItems}
        email={"lakeparadise.al@gmail.com"}
      />
      <BackButton />
    </div>
  )
}

export default LakeParadisePage
