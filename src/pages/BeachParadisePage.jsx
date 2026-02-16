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

import Loader from '../components/Loader'

import img from "../assets/Gemini_Generated_Image_yikv6lyikv6lyikv_1.png";


function BeachParadisePage() {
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
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053086/5_y3kej8.jpg",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053174/Aqua_Blue_Green_Modern_Vacation_Planning_Blog_Facebook_Post_crwru6.png",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053173/22-web-or-mls-DSC07391_gfham5.jpg",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053173/1_hvohzd.jpg",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053173/Gemini_Generated_Image_7cc4nx7cc4nx7cc4_steyoh.png",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053172/27-web-or-mls-DSC07431_gbvnyi.jpg",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053170/Aqua_Blue_Green_Modern_Vacation_Planning_Blog_Facebook_Post_1_r2ojqt.jpg",
      title: "Beach Paradise",
    },
    {
      img: "https://res.cloudinary.com/dx09c2kwf/image/upload/v1770053118/4_ixl6rx.jpg",
      title: "Beach Paradise",
    },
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
      <Navbar logoNameFirst={"Beach"} logoNameSecond={"Paradise"}/>
      <TopBanner/>
      <HeroSection propertyName="Beach Paradise" propertyDescription="Feel the Sand Between Your Toes at Our Coastal Beach Escape" heroImage = {"https://res.cloudinary.com/dx09c2kwf/image/upload/v1771265131/beach-paradise-hero-image_lkaogp.png"}/>
      <About propertyContent={"beach"} aboutImage={"http://res.cloudinary.com/dh6zjine0/image/upload/v1713786608/upload/gzeotn4q0vartrz6ewjf.png"}/>
      <Amenities/>
      
      <ImageCarousel hotelImages = {imageCarouselData}/>
      <BookingSection hotelName = "Beach Paradise" hotelUrl="beach-paradise"/>
      <BottomBanner propertyName="Beach Paradise" bottomBanner={"https://res.cloudinary.com/dx09c2kwf/image/upload/v1771266767/ChatGPT_Image_Jan_7_2026_03_53_58_AM_iycnul.png"}/>
      <Features/>

      <Location/>
      <BottomText/>

      <Footer
        logoNameFirst={"Beach"}
        logoNameSecond={"Paradise"}
        footerDescription={"Enjoy a relaxing vacation at our cozy beach house"}
        footerItems={footerItems}
      />
    </div>
  )
}

export default BeachParadisePage
