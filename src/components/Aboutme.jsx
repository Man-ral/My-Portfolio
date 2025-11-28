import { useGSAP } from '@gsap/react'
import React from 'react'
import gsap from 'gsap'
function Aboutme() {
  
  useGSAP(() =>{
    gsap.from("h1",{
      y:-30,
      opacity:0,
      delay:0.3,
      duration:2,
      // scrollTrigger:"h1"
    })
    gsap.from("p",{
      x:30,
      opacity:0,
      delay:2,
      duration:2,
      // scrollTrigger:"p"
    })
    gsap.from("button",{
      y:30,
      opacity:0,
      delay:3,
      duration:2,
      // scrollTrigger:"button"
    })
    gsap.from("img",{
      opacity:0.1,
      x:-800,
      delay:1.5,
      duration:2,
      // scrollTrigger:"img"
    })
    
  })
  return (
    <div className='w-full h-screen bg-[url(/see3.png)] flex flex-col bg-cover items-center text-black'>
         <div className=' w-full p-10 lg:text-[#FFE8DB] text-5xl font-bold flex justify-center'> <h1><span className='lg:text-black'>About m</span>e</h1></div>
         <div className=' w-2/3 lg:h-2/3 lg:flex relative'>
         <div className='lg:h-full lg:w-[45%] mx-8 flex lg:mt-14 '>
          <img src='/i4.jpg' className='object-cover lg:mt-4 rounded-2xl shadow-xl shadow-gray-800 lg:h-2/3 h-50 w-50 lg:w-fit'></img>
          
         </div>
         <div className='s1 h-full lg:w-[45%] w-full text-xs'>
          <p className='lg:text-[#FFE8DB] p-8 font-medium lg:mt-8 lg:text-xl lg:leading-loose '>I’m a developer specializing in Python and modern frontend technologies. With experience in React, Next.js, and Tailwind CSS, I enjoy building responsive, efficient, and visually appealing web applications. My focus is on creating solutions that combine clean code with great user experiences.
          </p>
          <button className='p-3 lg:mt-8 active:scale-90 lg:ml-5 ml-18 lg:w-sm lg:text-[#5682B1] cursor-pointer font-bold border-2'>Resume</button>
         </div>
         </div></div>
  )
}

export default Aboutme