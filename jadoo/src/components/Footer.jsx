import React from 'react'
import { FaFacebook, FaTwitter, FaWhatsapp } from "react-icons/fa"
const Footer = () => {
  return (
    <footer className=" py-10">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-8">
        {/* Column 1 */}
        <div>
          <h3 className="text-3xl font-semibold mb-4">Jadoo.</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400">Book your trip in minute, get full Control for much longer.</a></li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400">About</a></li>
            <li><a href="#" className="text-gray-400">Career</a></li>
            <li><a href="#" className="text-gray-400">Mobile</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400">Help/FAQ</a></li>
            <li><a href="#" className="text-gray-400">Press</a></li>
            <li><a href="#" className="text-gray-400">Affilates</a></li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3 className="text-lg font-semibold mb-4">More</h3>
          <ul className="space-y-2">
            <li><a href="#" className="text-gray-400">Airline fees</a></li>
            <li><a href="#" className="text-gray-400">Airline</a></li>
            <li><a href="#" className="text-gray-400">Low fare tips</a></li>
          </ul>
        </div>

        {/* Column 5 */}
        <div className='md:col-span-2 '>
          <ul className="space-y-2">
            
          <div className="flex gap-4 mt-3">
            <div className="bg-[#F5F5F5] text-[#84829A] h-10 w-10 rounded-full flex items-center justify-center hover:bg-orange-400 hover-text-white"><FaFacebook/></div>
            <div className="bg-[#F5F5F5] text-[#84829A] h-10 w-10 rounded-full flex items-center justify-center hover:bg-orange-400 hover-text-white"><FaWhatsapp/></div>
            <div className="bg-[#F5F5F5] text-[#84829A] h-10 w-10 rounded-full flex items-center justify-center hover:bg-orange-400 hover-text-white"><FaTwitter/></div>
          </div>
            <li className='my-2'><a href="#" className="text-gray-400">Discover our app</a></li>
            <div className='flex'>
                <div className='bg-black rounded-3xl h-10 px-3 text-[10px] flex items-center gap-2 text-white'>
                    <img src="assets/playstore.png" className='w-5 h-5' />
                    <div className='uppercase'>
                        <p className='font-bold'>Get it on</p>
                        <p className='text-gray-100'>Google play</p>
                    </div>
                </div>
               <div className='bg-black rounded-3xl h-10 px-3 ml-3 text-[10px] flex items-center gap-2 text-white'>
                    <img src="assets/apple1.png" className='w-6 h-6' />
                    <div className=''>
                        <p className=' text-gray-100'>Available on the</p>
                        <p className=' font-bold'>Apple Store</p>
                    </div>
                </div>
            </div>
          </ul>
        </div>
      </div>

      <div className="text-center text-gray-500 mt-10">
          All rights reserved@jadoo.co
      </div>
    </footer>
  )
}

export default Footer
