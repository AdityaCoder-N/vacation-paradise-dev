import React from 'react';
import HomePageHero from '../components/home-page-components/HomePageHero';
import { HomeNavbar } from '../components/home-page-components/HomeNavbar';
import PropertyListing from '../components/home-page-components/PropertyListing';
import Footer from '../components/Footer';
import HomeFeatures from '../components/home-page-components/HomeFeatures';
import HomeContactForm from '../components/home-page-components/HomeContactForm';


const Home = () => {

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


  return (
    <div className='relative w-full flex flex-col justify-center items-center'>
      <HomeNavbar/>
      <HomePageHero />
      <PropertyListing />
      <HomeFeatures/>
      <HomeContactForm/>
      <Footer
        logoNameFirst={"Vacation"}
        logoNameSecond={"Paradise"}
        footerDescription={"Enjoy your stay at one of our pristine locations"}
        footerItems={footerItems}
      />
    </div>
  );
};

export default Home;
