import React from 'react'
import { useNavigate } from 'react-router-dom'
import beachParadise from '../../assets/beach-paradise-editted.png'
import lakeParadise from '../../assets/lake-paradise.jpeg'

const PropertyCard = ({img, title, description, route}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (route) navigate(route);
  };

  return (
    <div
      className="relative overflow-hidden rounded-xl h-64 md:h-[400px] group hover:cursor-pointer"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
    >
      <img src={img} alt={title} className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500" />
      {/* darken/vignette on hover */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-60 transition duration-500"></div>
      {/* "Click to visit" text at top */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-center pt-4 -translate-y-full group-hover:translate-y-0 transition-transform duration-500 pointer-events-none text-lg font-semibold">
        <span className="text-white text-sm md:text-base font-semibold">Click to visit</span>
      </div>
      {/* slide-up content */}
      <div className="absolute left-0 right-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
        <h3 className="text-white text-2xl font-bold">{title}</h3>
        <p className="text-white text-md mt-1">{description}</p>
      </div>
    </div>
  )
}

const PropertyListing = () => {
  return (
    <section className="w-full flex flex-col items-center py-12 px-4 md:px-8">
      <div className="max-w-4xl text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Vacation Properties</h2>
        <p className="text-base md:text-lg text-zinc-700">Handpicked escapes for every mood — lakeside serenity and coastal calm. Explore two distinct properties and find the one that fits your next getaway.</p>
      </div>

      <div className="w-full max-w-[90%] grid grid-cols-1 md:grid-cols-2 gap-6">
        <PropertyCard img={lakeParadise} title="Lake Paradise" description="Spacious decks, sunset views, and private dock access for a relaxing stay." route="/lake-paradise" />
        <PropertyCard img={beachParadise} title="Beach Paradise" description="Comfortable interiors, great natural light, and a peaceful beach." route="/beach-paradise" />
      </div>
    </section>
  )
}

export default PropertyListing
