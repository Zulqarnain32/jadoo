import React from "react";

const Destinations = () => {
  return (
    <>
      <div className="px-6 md:px-0 py-10 ">
        
        <div className="text-center my-12">
          <h2 className="text-[#DF6951] tracking-wide text-sm uppercase">
            Top Destinations
          </h2>
          <h1 className="text-3xl md:text-5xl mt-2 volkhov">
            Top Destinations
          </h1>
        </div>

        {/*  GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-0 place-items-center ">

          {/* CARD 1 */}
          <div className="h-[400px] w-[300px] shadow-lg rounded-xl md:justify-self-start">
            <img
              src="assets/des1.png"
              alt="destination"
              className="h-[300px] w-full object-cover rounded-xl "
            />
            <div className="flex justify-between px-3 mt-3 text-[#5E6282]">
              <p>Rome, Italy</p>
              <p>$5.42k</p>
            </div>
            <p className="px-3 mt-2 text-[#5E6282]">10 Days Trip</p>
          </div>

          {/* CARD 2 */}
          <div className="h-[400px] w-[300px] shadow-lg rounded-xl md:justify-self-center">
            <img
              src="assets/des2.jpg"
              alt="destination"
              className="h-[300px] w-full object-cover rounded-xl"
            />
            <div className="flex justify-between px-3 mt-3 text-[#5E6282]">
              <p>Rome, Italy</p>
              <p>$5.42k</p>
            </div>
            <p className="px-3 mt-2 text-[#5E6282]">10 Days Trip</p>
          </div>

          {/* CARD 3 */}
          <div className="h-[400px] w-[300px] shadow-lg rounded-xl md:justify-self-end">
            <img
              src="assets/des3.png"
              alt="destination"
              className="h-[300px] w-full object-cover rounded-xl"
            />
            <div className="flex justify-between px-3 mt-3 text-[#5E6282]">
              <p>Rome, Italy</p>
              <p>$5.42k</p>
            </div>
            <p className="px-3 mt-2 text-[#5E6282]">10 Days Trip</p>
          </div>

        </div>
      </div>
    </>
  );
};

export default Destinations;
