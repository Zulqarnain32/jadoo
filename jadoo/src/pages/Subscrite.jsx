import React from "react";

const Subscrite = () => {
  return (
    <>
      <div className="bg-[#DFD7F9] py-10 px-4 md:rounded-tl-[100px] md:rounded-xl mb-20">
        {/* Heading */}
        <h1 className="text-center gray font-semibold text-2xl sm:text-3xl lg:text-[33px] ">
          Subscribe to get information, latest news and other <br className="hidden sm:block" />
          interesting offers about Jadoo
        </h1>

        {/* Input Section */}
        <div className="mt-14 mb-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <input
            type="text"
            placeholder="Your Email"
            className="h-10 bg-white px-3 w-full sm:w-[300px] rounded-md outline-0 gray"
          />

          <button className="bg-[#FF7D68] text-white h-10 px-6 rounded-md cursor-pointer w-full sm:w-auto">
            Subscribe
          </button>
        </div>
      </div>
    </>
  );
};

export default Subscrite;
