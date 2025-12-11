import React from 'react'

const Skills = () => {
    const project=[{name:"HTML"},{name:"CSS"},{name:"JavaScripts"},{name:"React"},{name:"Git",}]
  return (
    <>
     <h1 className='text-3xl font-bold mb-4'>Skills</h1>
    <div className=' border-2'>
       
        <div >
        <ul className='flex justify-start'>{project.map((e,i)=>(
            <li className='text-white pr-4 rounded gap-2rounded-2xl p-1.5 m-2 bg-black ' key={i}>{e.name}</li>
        ))}</ul>
    </div>
    </div>
 </> )
}

export default Skills