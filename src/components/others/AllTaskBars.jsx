import React from 'react'

const AllTaskBars = () => {
  return (
    <div className='h-45 bg-[#505050] flex gap-5 items-center justify-between px-5  '>
      <div className='h-[60%] bg-blue-300 w-[20%] rounded-2xl pl-5 pt-2 flex items-start gap-5 flex-col  leading-10'><h1 className='text-2xl font-bold '>0</h1><p className='text-xl font-700' >New Task</p></div>
      <div className='h-[60%] bg-green-300 w-[20%] rounded-2xl pl-5 pt-2 flex items-start gap-5 flex-col  leading-10'><h1 className='text-2xl font-bold '>0</h1><p className='text-xl font-700' >Completed Task</p></div>
      <div className='h-[60%] bg-yellow-300 w-[20%] rounded-2xl pl-5 pt-2 flex items-start gap-5 flex-col  leading-10'><h1 className='text-2xl font-bold '>0</h1><p className='text-xl font-700' >Accepted Task</p></div>
      <div className='h-[60%] bg-red-400 w-[20%] rounded-2xl pl-5 pt-2 flex items-start gap-5 flex-col  leading-10'><h1 className='text-2xl font-bold '>0</h1><p className='text-xl font-700' >Failed Task</p></div>
    </div>
  )
}

export default AllTaskBars
