
import React, { useState, useEffect } from "react";

import { Menu, X } from "lucide-react";
import logo from "../../assets/logo.png";


export const HomeNavbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show navbar if scrolling up or at top, hide if scrolling down
      if (currentScrollY < lastScrollY || currentScrollY < 50) {
        setShowNavbar(true);
      } else {
        setShowNavbar(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const handleNav = (href) => {
    // navigate to route or anchor
    window.location.href = href;
    setShowMenu(false);
  };

  const handleSmoothScroll = (targetId) => {
    const target = document.getElementById(targetId);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 100,
        behavior: "smooth",
      });
    }
    setShowMenu(false);
  };

  return (
    <header className={`fixed top-0 left-0 w-full z-30 transition-transform duration-300 ${showNavbar ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="flex items-center justify-between px-4 md:px-12 py-4 text-white text-xl font-semibold bg-transparent">
        {/* Left - Logo */}
        <a href="/" className="relative font-barlow">
          <img src={logo} alt="logo" className="w-[100%]" width={100} />
          <div className="absolute flex items-center gap-1 w-[150px] top-[45%] -translate-y-1/2 left-[40%] ">
            <span>Vacation </span><span className="font-bold">Paradise</span>
          </div>
        </a>

        {/* Center - Links (desktop) */}
        <nav className="hidden mac:flex items-center absolute left-1/2 transform -translate-x-1/2">
          <div className="flex gap-4 items-center bg-black/40 backdrop-blur-sm px-4 py-2 rounded-full shadow-md">
            <a href="/" className="text-white px-3 py-1 rounded hover:bg-white/10 drop-shadow-md">Home</a>
            <a href="/lake-paradise" className="text-white px-3 py-1 rounded hover:bg-white/10 drop-shadow-md">Lake Paradise</a>
            <a href="/beach-paradise" className="text-white px-3 py-1 rounded hover:bg-white/10 drop-shadow-md">Beach Paradise</a>
            <a href="/explore" className="text-white px-3 py-1 rounded hover:bg-white/10 drop-shadow-md">Explore</a>
          </div>
        </nav>

        {/* Right - Contact / Mobile Menu Toggle */}
        <div className="flex items-center gap-4 z-20">
          <a href="#book" onClick={() => handleSmoothScroll('book')} className="hidden mac:inline-block text-white hover:underline font-bold">Contact Us</a>

          <div className="mac:hidden">
            {showMenu ? (
              <X className="text-white text-2xl cursor-pointer" onClick={toggleMenu} />
            ) : (
              <Menu className="text-white text-2xl cursor-pointer" onClick={toggleMenu} />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <div className="mac:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40">
          <div className="absolute top-0 right-0 w-3/4 max-w-xs h-full bg-[#0b1220] text-white p-6 flex flex-col gap-6">
            <div className="flex justify-end">
              <X className="text-white text-2xl cursor-pointer" onClick={toggleMenu} />
            </div>
            <a onClick={() => handleNav('/')} className="cursor-pointer text-lg">Home</a>
            <a onClick={() => handleNav('/lake-paradise')} className="cursor-pointer text-lg">Lake Paradise</a>
            <a onClick={() => handleNav('/beach-paradise')} className="cursor-pointer text-lg">Beach Paradise</a>
            <a onClick={() => handleNav('/explore')} className="cursor-pointer text-lg">Explore</a>
            <div className="mt-auto">
              <a onClick={() => { handleSmoothScroll('book'); }} className="block w-full text-center bg-white text-[#2637D3] px-4 py-3 rounded-lg font-semibold">Contact Us</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
