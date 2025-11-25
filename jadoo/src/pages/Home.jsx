import React from "react";
import { IoPlayCircleSharp } from "react-icons/io5";

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row w-full px-6 md:px-0 py-10">
      
      {/* LEFT TEXT SECTION */}
      <div className="w-full md:w-1/2 flex items-center mb-10 md:mb-0">
        <div>
          <h2 className="uppercase font-semibold text-[#DF6951] text-sm md:text-base">
            Best Destinations around the world
          </h2>

          <h1 className="text-4xl md:text-6xl lg:text-7xl volkhov my-4 leading-tight">
            Travel, enjoy <br /> and live a new <br /> and full life
          </h1>

          <p className="font-sans text-[15px] md:text-[16px] mb-6 text-[#5E6282] text-justify">
            Built Wicket longer admire do barton vanity itself do in it.
            Preferred to sportsmen Lorem ipsum dolor sit amet. it engrossed listening.
            Park gate sell they west hard for the.
          </p>

          <div className="flex items-center gap-5 mt-4">
            <button className="bg-[#F1A501] text-white px-5 py-2 rounded-md">
              Find out more
            </button>

            <button className="text-[14px] flex items-center">
              <IoPlayCircleSharp className="text-red-400 text-[40px] mr-1" />
              Play Demo
            </button>
          </div>
        </div>
      </div>

      {/* RIGHT IMAGE SECTION */}
      <div className="w-full md:w-1/2 flex justify-center md:justify-end">
        <img
          src="assets/home.png"
          className="w-full max-w-md md:max-w-lg lg:max-w-xl object-contain"
          alt="Travel"
        />
      </div>
    </div>
  );
};

export default Home;
