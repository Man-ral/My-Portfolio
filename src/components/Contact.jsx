import React from 'react'
import { Linkedin, Mail } from 'lucide-react'

function Contact() {
  return (
    <div className='h-screen bg-black'>
            <div className='h-1/2 w-full'>
              <h1 className='flex justify-center items-center text-center h-full text-6xl font-bold text-[#EFECE3]'>Contact info</h1>
            </div>
            <div className='h-1/2 w-full bg-[#739EC9] text-black lg:flex justify-evenly items-center'>
            <div className='flex border-2 h-fit p-4 bg-black text-[#5682B1] m-5'>
              <Mail />
              <span className='ml-1 font-bold'>immanral27@gmail.com</span>
              </div>
              <div className='border-2 p-4 h-fit bg-black text-[#5682B1] m-5'>
                <a href='https://www.linkedin.com/in/mayank-manral-8b5a4b24a' className='flex'>
                <Linkedin />
                <span className='font-bold ml-2'>Linkedin</span>
                </a>
              </div>
            </div>
          </div>
  )
}

export default Contact