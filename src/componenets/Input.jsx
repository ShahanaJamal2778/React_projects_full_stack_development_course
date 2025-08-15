import React from 'react'

function Input({onChangeFunction}) {
  return (
    <input type="text" placeholder='enter your  username' 
    onChange={onChangeFunction}
    className='px-3 bg-slate-200 border-none outline=none ring-sky-400 ring-2 rounded-md w-3xs py-2' />
  )
}

export default Input
