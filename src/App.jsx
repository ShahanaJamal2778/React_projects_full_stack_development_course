import { useState } from 'react'

import './App.css'
import Input from './componenets/Input'
import Button from './componenets/Button'
import Card from './componenets/Card'


function App() {

  // const [UserData, setUserData] = useState({})
  // useEffect(() => {
  //   fetch("https://api.github.com/users/
  // }
const [inputValue, setInputValue]= useState("");
  return (
    <>
      <div className='w-full h-screen bg-slate-900 flex justify-center p-20'>
        <div className='w-7xl p-2 max-auto'>
          <div className='w-full flex items-center justify-center gap-3'>
            <Input value={inputValue} onChangeFunction={(e)=>{
              setInputValue(e.target.value);
              
            }} />
            <Button myClickFunction={
              () => {
                alert("Button Clicked!");
              }
            } />

          </div>
          <div className='flex items-center justify-center mt-20'>
            <Card />
          </div>
        </div>
      </div>

    </>
  )
}

export default App
