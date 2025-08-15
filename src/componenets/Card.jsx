import React from 'react'

function Card() {
  return (
    <div className='w-sm bg-slate-200 flex flex-col items-center justify-center p-5 gap-5 rounded-md'>
      <img src="https://avatars.githubusercontent.com/u/192826652?v=4" alt="error" 
      className='h-20 w-20 rounded-full ring-2 ring-amber-300'/>
      <h2 className='text-black'>Shahana Mansoor</h2>
      <p className='text-gray-500 text-sm '>@shaman</p>
    </div>
  )
}

export default Card
