import React from 'react'
import contact from '../assets/Gemini_E_commerce_Contact.png'
import Title from '../components/Title'
import NewLetterBox from '../components/NewLetterBox'

const Contact = () => {
  return (
    <div className='w-[100vw] min-h-[100vh] flex items-center justify-center flex-col bg-gradient-to-l from-[#141414] to-[#0c2025] gap-[50px] p-[80px]'>
      <Title text1={"CONTACT"} text2={"US"} />
      <div className='w-[100%] flex items-center justify-center flex-col lg:flex-row'>
        <div className='lg:w-[50%] w-[100%] flex items-center justify-center'>
          <img src={contact} alt="" className='lg:w-[70%] w-[80%] shadow-md shadow-black rounded-sm' ></img>
        </div>
        <div className='lg:w-[50%] w-[80%] flex items-start justify-center gap-[20px] flex-col mt-[20px] lg:mt-[0px]'>
          <p className='lg:w-[80%] w-[100%] text-[white] font-bold lg:text-[18px] text-[15px]'>Our Store</p>
          <p className='lg:w-[80%] w-[100%] text-[white] md:text-[16px] text-[13px]'>
            <li>Akurdi Railway Station</li>
            <li>Near PCCOE college, Pune, Maharashtra, India</li>
          </p>
          <p className='lg:w-[80%] w-[100%] text-[white] md:text-[16px] text-[13px]'>
            <li>tel: +91-9370637761</li>
            <li>Email: admin@ecommerce.com</li>
          </p>
          <p className='lg:w-[80%] w-[100%] text-[15px] text-[white] lg:text-[18px] mt-[10px] font-bold'>Careers at OneCart</p>
          <p className='lg:w-[80%] w-[100%] text-[white] md:text-[16px] text-[13px]'>Learn more about our teams and job openings</p>
          <button className='px-[30px] py-[20px] flex items-center justify-center text-[white] bg-transparent border active:bg-slate-600 rounded-md'>Explore Jobs</button>
        </div>
      </div>
      <NewLetterBox />
    </div>
  )
}

export default Contact
