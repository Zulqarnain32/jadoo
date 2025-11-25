import React, { useState, useEffect } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";

const Navbar = () => {
  const [showNavbar, setShowNavbar] = useState(false);

  const handleShowNavbar = () => setShowNavbar(!showNavbar);
  const closeNav = () => setShowNavbar(false);

  useEffect(() => {
    document.body.style.overflow = showNavbar ? "hidden" : "auto";
  }, [showNavbar]);

  return (
    <div className="px-10 md:px-0 h-[70px] flex justify-between items-center sticky top-0 bg-blue-500 md:bg-white z-50">
      <h1 className="font-bold text-[25px] text-white md:text-black">Jadoo</h1>

      {/* Hamburger Icon */}
      <div className="md:hidden cursor-pointer" onClick={handleShowNavbar}>
        <GiHamburgerMenu className="text-3xl text-white" />
      </div>

      {/* Sidebar ....  when to show when to hide*/} 
      <div
        className={`absolute md:static top-[70px] left-0 bg-blue-500 md:bg-transparent text-white md:text-black w-[200px] md:w-auto h-screen md:h-auto transition-all duration-300 ease-in-out
        ${showNavbar ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0`}
      >
        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-3xl md:hidden"
          onClick={closeNav}
        >
          <RxCross2 />
        </button>

        <ul className="flex flex-col md:flex-row gap-6 md:gap-10 px-6 mt-10 md:mt-0 text-[17px] font-semibold">
          <li><a href="">Destinations</a></li>
          <li><a href="">Hotels</a></li>
          <li><a href="">Flights</a></li>
          <li><a href="">Bookings</a></li>
          <li><a href="">Login</a></li>
          <li>
            <a href="" className="border md:border-black border-white rounded-md px-3 py-1">
              Sign up
            </a>
          </li>
          <li><a href="">En</a></li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
