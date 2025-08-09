import React from 'react'

const Navigation = () => {
  return (
    <div className="navbar bg-slate-600 flex justify-between items-center " >
        <span className='text-white text-xl mx-5 cursor-pointer hover:bg-slate-500 rounded-md p-2 '>TASKMGR</span>
        <ul className='flex  gap-2 mx-5 p-1'>
            
            <button className='cursor-pointer hover:bg-slate-500 text-white rounded-md p-2'>Home</button>
            <button className='cursor-pointer hover:bg-slate-500 text-white rounded-md p-2'>About Us</button>
        
        </ul>
    </div>
  )
}

export default Navigation
