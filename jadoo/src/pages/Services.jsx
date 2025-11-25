import React from "react";
import serviceData from "../serviceApi/ServicesData";

const Services = () => {
  return (
    <>
      <div className="px-4 md:px-10 lg:px-20 py-10">
        <div className="text-center my-12">
          <h2 className="text-[#5E6282] font-medium">Category</h2>
          <h1 className="text-3xl md:text-5xl mt-2 font-bold volkhov">
            We Offer Best Services
          </h1>
        </div>

        <div className="grid  grid-cols-1  sm:grid-cols-2  lg:grid-cols-4  gap-6 ">
          {serviceData.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all"
            >
               <div className="flex justify-center mb-4">
                <img src={item.icon} alt="" className="h-14" />
              </div>
              
              <h2 className="text-xl font-semibold mb-2 text-center">{item.title}</h2>
              <p className="text-gray-500 text-sm text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Services;
