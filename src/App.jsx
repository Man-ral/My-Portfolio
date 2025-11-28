import React, { useEffect , useRef, useState } from 'react'
import Loader from './components/Loader'
import Home from './components/Home';
import Aboutme from './components/Aboutme';
import Skills from './components/Skills';

import Contact from './components/Contact';
import Project from './components/Project';
import LazyMountFade from './components/LazyMountFade';

import {gsap} from 'gsap'

function App() {
  const [useLoader, setUseLoader]= useState(false);

  const mainRef=useRef(null)
  
  useEffect(() =>{
    const mainDiv = mainRef.current

    mainDiv.addEventListener("mousemove",(pars) =>{
        gsap.to(".m1",{
          x:pars.x,
          y:pars.y,
          duration:0.5
        })
      
    })
  },[])
  useEffect(() =>{
    const hasPalyed = sessionStorage.getItem("hasAnimPlayed");
    
    if(!hasPalyed){
      const hideTimer =setTimeout(() => {
      setUseLoader(true);
      const timer=setTimeout(() =>{
        setUseLoader(false)
        sessionStorage.setItem("hasAnimPlayed","true");
      },4000);
      return () => clearTimeout(timer)
    },0)

    return () => clearTimeout(hideTimer)
    }
  },[])



  
  

 const aboutRef =useRef(null);

  return (
    // <div className='w-full bg-[#000000] text-[#EFECE3]'>
    //   {useLoader && <Loader />}
    <div className=' w-full bg-[#000000] text-[#EFECE3]' ref={mainRef}>
        <div className='fixed bg-white h-3 w-3 rounded-full m1'></div>
      {useLoader ? (
        <Loader />
      ) : (
        <> 
        
      <Home onNext={() => (aboutRef.current?.scrollIntoView({behavior: "smooth"}))} />
      <div ref={aboutRef}>
       <LazyMountFade>
        <Aboutme />
        </LazyMountFade>
      </div>
      <LazyMountFade>
      <Skills />
      </LazyMountFade>
      <LazyMountFade>
      <Project />
      </LazyMountFade>
      <LazyMountFade>
      <Contact />
      </LazyMountFade>
      </>
  )}
    </div>
  )
}

export default App



