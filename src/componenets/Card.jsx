import React from 'react'

function Card({imagelink,name,username}) {
  return (
    <div className='w-sm bg-slate-200 flex flex-col items-center justify-center p-5 gap-5 rounded-md'>
      <img src={imagelink} alt="error" 
      className='h-20 w-20 rounded-full ring-2 ring-amber-300'/>
      <h2 className='text-black'>{name}</h2>
      <p className='text-gray-500 text-sm '>@{username}</p>
    </div>
  )
}

export default Card
