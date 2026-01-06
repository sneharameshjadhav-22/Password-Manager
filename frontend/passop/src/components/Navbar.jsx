import React from 'react'

const Navbar = () => {
  return (
    
    <nav className='bg-purple-800 text-white'>
      <div className='mycontainer flex justify-between items-center px-4  py-5 h-14'>
        <div className='logo font-bold'>
          
          <span className='text-green-500'>&lt;</span>
          Pass
          <span className='text-green-500'>OP/&gt;</span>
        

        </div>
      
         <div className='logo font-bold'>Passop</div>
{/* 
        <ul>
            <li className='flex gap-4 '>
                <a className='hover:font-bold' href='/'>home</a>
                <a className='hover:font-bold' href='#'>about</a>
                <a  className='hover:font-bold' href='#'>contact</a>
            </li>
        </ul> */}
        <button className='text-white bg-green-500 my-5 rounded-full flex  justify-be items-center'>
          <img  className='invert w-10 p-1' src="github.jpg" alt="github logo" />
          <span className='font-bold px-2'>Github</span>

        </button>
        </div>
    </nav>
  )
}

export default Navbar
