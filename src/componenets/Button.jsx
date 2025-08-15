import React from 'react'

function Button({myClickFunction}) {
  return (
    <div>
      <button className='text-white py-2 px-3.5 bg-sky-800 cursor-pointer rounded-md' 
      onClick={myClickFunction}>Search</button>
    </div>
  )
}

export default Button
