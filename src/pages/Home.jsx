import React from 'react';
import HomePageHero from '../components/home-page-components/HomePageHero';
import { HomeNavbar } from '../components/home-page-components/HomeNavbar';
import PropertyListing from '../components/home-page-components/PropertyListing';
import Footer from '../components/Footer';


const Home = () => {
  return (
    <div className='relative w-full flex flex-col justify-center items-center'>
      <HomeNavbar/>
      <HomePageHero />
      <PropertyListing />
      <Footer logoNameFirst={"Vacation"} logoNameSecond={"Paradise"}/>
    </div>
  );
};

export default Home;
