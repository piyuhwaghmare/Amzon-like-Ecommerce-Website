import React from 'react'
import logo from "../assets/E_commerce_logo.jpg"
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Footer = () => {

  const navigate = useNavigate();

  return (
    <footer className='w-full bg-gradient-to-r from-[#141414] to-[#0c2025] text-gray-300 mt-20'>
      
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10 md:gap-14 border-b border-gray-800'>
        
        <div className='flex flex-col items-start'>
          <div className='flex items-center gap-3 mb-6'>
            <img src={logo} alt="NexusMart Logo" className='w-10 h-10 rounded-full border border-gray-600' />
            <span className='text-2xl font-semibold text-white tracking-wide'>NexusMart</span>
          </div>
          <p className='text-sm leading-relaxed text-gray-400 md:w-3/4'>
            NexusMart is your premium all-in-one shopping destination. We prioritize quality, speed, and trust to ensure your lifestyle needs are met with excellence.
          </p>
        </div>

        <div>
          <h3 className='text-white font-medium text-lg mb-5'>COMPANY</h3>
          <ul className='flex flex-col gap-3 text-sm'>
            <li className='cursor-pointer hover:text-[#aaf5fa] transition-colors duration-300' onClick={() => navigate('/')}>Home</li>
            <li className='cursor-pointer hover:text-[#aaf5fa] transition-colors duration-300' onClick={() => navigate('/about')}>About Us</li>
            <li className='cursor-pointer hover:text-[#aaf5fa] transition-colors duration-300' >Delivery & Returns</li>
            <li className='cursor-pointer hover:text-[#aaf5fa] transition-colors duration-300' >Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className='text-white font-medium text-lg mb-5'>GET IN TOUCH</h3>
          <ul className='flex flex-col gap-3 text-sm mb-6'>
            <li>+91 9370637761</li>
            <li>support@onecart.com</li>
          </ul>
          
          <div className='flex gap-4'>
            <div className='p-2 rounded-full border border-gray-600 hover:border-[#aaf5fa] hover:text-[#aaf5fa] cursor-pointer transition-all'>
                <FaFacebookF size={18} />
            </div>
            <div className='p-2 rounded-full border border-gray-600 hover:border-[#aaf5fa] hover:text-[#aaf5fa] cursor-pointer transition-all'>
                <FaInstagram size={18} />
            </div>
            <div className='p-2 rounded-full border border-gray-600 hover:border-[#aaf5fa] hover:text-[#aaf5fa] cursor-pointer transition-all'>
                <FaTwitter size={18} />
            </div>
            <div className='p-2 rounded-full border border-gray-600 hover:border-[#aaf5fa] hover:text-[#aaf5fa] cursor-pointer transition-all'>
                <FaLinkedinIn size={18} />
            </div>
          </div>
        </div>

      </div>

      <div className='py-6 text-center text-xs text-gray-500'>
        <p>Copyright 2024 © NexusMart.com - All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer