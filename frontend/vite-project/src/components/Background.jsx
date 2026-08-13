import React from 'react'
import Image1 from '../assets/E_commerce_image1.jpg'
import Image2 from '../assets/E_commerce_image2.jpg'
import Image3 from '../assets/E_commerce_image3.jpg'
import Image4 from '../assets/E_commerce_image4.jpg'

function Background({heroCount}) {
  
   if(heroCount === 0) {
    return <img src={Image1} alt="Image1" className='w-[60%] h-[100%] float-right overflow-auto object-cover' />
   }
   else if(heroCount === 1) {
    return <img src={Image2} alt="Image2" className='w-[60%] h-[100%] float-right overflow-auto object-cover' />
   }
   else if(heroCount === 2) {
    return <img src={Image3} alt="Image3" className='w-[60%] h-[100%] float-right overflow-auto object-cover' />
   }
   else {
    return <img src={Image4} alt="Image4" className='w-[60%] h-[100%] float-right overflow-auto object-cover' />
   }
   
}

export default Background
