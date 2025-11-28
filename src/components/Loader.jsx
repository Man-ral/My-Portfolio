import React, { useEffect, useState } from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'

function Loader() {
  const [index,setIndex] = useState(0);

  const words = [
      "पैलाग",
      "नमस्ते",     
      "नमस्कार",       
      "राधे राधे",
      "राम राम", 
      "खम्मा घणी",
      "सत श्री अकाल",
      "जय जिनेन्द्र",      
      "सलाम", 
      "आदाब",
      "آداب" ,
      "వణక్కం",
      "வணக்கம்",
      "ನಮಸ್ಕಾರ",
      "നമസ്കാരം",
      "నమస్కారం",       
      "Bonjour",     
      "Hola"
    ];

    useEffect(() =>{
      let current = 0
      const interval=setInterval(() => {
        current = (current +1 )%words.length;
        // setIndex(prev => (prev+1)%words.length)
        setIndex(current)
        return () =>clearInterval(interval)
      },200)
    },[])

    
    useGSAP(() =>{
      gsap.to(".a1",{
        x:1200,
        delay:2.5,
        duration:2
      })
    })

    

  return (
    <div className='a1 w-full h-screen flex justify-center items-center text-center bg-black text-7xl text-white font-bold' >
      <div className='drop-shadow-[1px_1px_20px_blue] font-serif animate-pulse'>
      {words[index]}
      </div>
    </div>
  )
}

export default Loader