import React from 'react'
import skills from '../assets/skills'
function Skills() {
  const myskills=skills

  return (
    <div className='h-screen bg-black flex flex-col items-center'>
        <div className='p-10 text-6xl font-bold text-[#EFECE3]'><h1>Skills</h1></div>
        <div className=' h-[80%] w-[90%] flex flex-wrap justify-evenly gap-5'> 
          {myskills.map((item,idx) =>{
              return <div key= {idx} className=' lg:h-1/4 lg:w-1/4 lg:mt-2 rounded-2xl border-2 border-[#5682B1] flex items-center justify-center flex-col text-[#739EC9]'>
                <h1 className='font-bold p-2 lg:p-0 '>{item.skill}</h1>
                <h3 className='p-2 text-[#FFE8DB] hidden lg:block'>{item.description}</h3>
              </div>
          })}
        </div>

      </div>
  )
}

export default Skills