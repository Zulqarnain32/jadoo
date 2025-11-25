import React from 'react'

const Trip = () => {
  return (
    <>
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 px-6 md:px-0  py-10">

        {/* LEFT TEXT SECTION */}
        <div className="w-full lg:w-1/2">
          <p className="text-[#5E6282] font-semibold">Easy and Fast</p>
          <h1 className="text-3xl md:text-4xl volkhov my-4 leading-tight">
            Book Your Next Trip <br /> In 3 Easy Steps
          </h1>

          {/* Step 1 */}
          <div className="flex gap-4 items-start mt-5">
            <div className="flex items-center justify-center h-[50px] w-[50px] rounded-md bg-[#F0BB1F] text-white">
              b
            </div>
            <div>
              <p className="font-semibold text-[#5E6282]">Choose Destination</p>
              <p className="text-[#5E6282] mt-1">
                Lorem ipsum dolor sit amet consectetur <br />
                adipisicing elit. Cumque, error maiores.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex gap-4 items-start mt-5">
            <div className="flex items-center justify-center h-[50px] w-[50px] rounded-md bg-[#F15A2B] text-white">
              b
            </div>
            <div>
              <p className="font-semibold text-[#5E6282]">Make Payment</p>
              <p className="text-[#5E6282] mt-1">
                Lorem ipsum dolor sit amet consectetur <br />
                adipisicing elit. Cumque, error maiores.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex gap-4 items-start mt-5">
            <div className="flex items-center justify-center h-[50px] w-[50px] rounded-md bg-[#006380] text-white">
              b
            </div>
            <div>
              <p className="font-semibold text-[#5E6282]">Reach Airport on Date</p>
              <p className="text-[#5E6282] mt-1">
                Lorem ipsum dolor sit amet consectetur <br />
                adipisicing elit. Cumque, error maiores.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT CARD SECTION */}
        <div className=" w-[300px] shadow-lg p-4 rounded-lg shrink-0">
          <img
            src="/assets/trip.jpg"
            alt="Trip"
            className="rounded-lg mb-3 h-[180px] w-full object-cover"
          />

          <h1 className="text-lg font-semibold">Trip to Greece</h1>
          <p className="text-[#84829A] my-2">14-29 June · By Robbin</p>

          <div className="flex gap-4">
            <div className="bg-[#F5F5F5] text-[#84829A] h-10 w-10 rounded-full flex items-center justify-center">A</div>
            <div className="bg-[#F5F5F5] text-[#84829A] h-10 w-10 rounded-full flex items-center justify-center">A</div>
            <div className="bg-[#F5F5F5] text-[#84829A] h-10 w-10 rounded-full flex items-center justify-center">A</div>
          </div>

          <p className="text-[#84829A] my-3">24 People Going</p>
        </div>

      </div>
    </>
  );
}

export default Trip;
