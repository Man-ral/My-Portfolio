import { useGSAP } from '@gsap/react'
import React from 'react'
import gsap from 'gsap'

function Home({ onNext}) {

  
  useGSAP(() =>{
    gsap.from("h1",{
      x:-30,
      delay:0.3,
      duration:2,
      stagger:1,
      opacity:0
    });
    gsap.from(".b1",{
      x:30,
      duration:2,
      delay:2.5,
      opacity:0
      
    })
  })
  
  return (
    <div className='h-screen justify-center flex flex-col gap-10'>
        <h1 className='text-4xl lg:text-6xl p-6 lg:p-10 font-bold text-[#FFE8DB]'>Hi, my name is <span className='text-[#5682B1]'>Mayank Manral</span></h1>
        <h1 className='text-2xl lg:text-6xl p-2 lg:p-10 font-medium  text-[#FFE8DB]'>I am the unknown developer</h1>
        <div className='w-full'>
        <button className='b1 lg:text-4xl transform p-4 mt-7 relative cursor-pointer lg:left-230 left-20 text-[#5682B1] border-[#4A70A9] border-4 lg:w-1/6 active:scale-95' onClick={onNext}>Know More</button>
        
         
        </div>
      </div>
  )
}

export default Home