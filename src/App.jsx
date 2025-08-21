import { useEffect, useState } from 'react'

import './App.css'
import Input from './componenets/Input'
import Button from './componenets/Button'
import Card from './componenets/Card'
import CardSkeleton from './componenets/CardSkeleton'


function App() {
  // const [inputValue, setInputValue] = useState("");
  // const [UserData, setUserData] = useState({});
  // const [Loading, setLoading] = useState(false);
  // async function apiCall() {
  //   setLoading(true);
  //   let response = await fetch(`https://api.github.com/users/${inputValue}`)
  //   let data = await response.json();
  //   console.log(data);
  //   setUserData(data);
  //   setLoading(false);

// const profileData=useGithubPortfolio("Saif72437");
// console.log(profileData)
const {porfiledata, Loading}= useApiCall();
if (Loading) {
  return <div>loading</div>
}

  return (
    <>
      <div className='w-full h-screen bg-slate-900 flex justify-center p-20'>
        <div>{data.username}</div>
        {/* <div className='w-7xl p-2 max-auto'>
          <div className='w-full flex items-center justify-center gap-3'>
            <Input value={inputValue} onChangeFunction={(e) => {
              setInputValue(e.target.value);

            }} />
            <Button myClickFunction={
              () => {
                apiCall();

              }} />

          </div>
          <div className='flex items-center justify-center mt-20'>
            {

Loading && <CardSkeleton/>
            }
            {
              !Loading && <Card imagelink={UserData.avatar_url} name={UserData.name} username={UserData.login} />}
          </div>
        </div> */}

        

      </div>

    </>
  )
}

export default App


//custom Hooks
// function useGithubPortfolio(username) {
function useApiCall() {
  const [profileData, setProfileData] = useState(null)
  const [Loading, setLoading] = useState(true);

useEffect(() => {
  // fetch(`https://api.github.com/users/${username}`).then((response) => {
  fetch(`https://jsonplaceholder.typicode.com/todos/1`).then((response) => {
    response.json().then((data) => {
      setProfileData(data);
      setLoading(false);
    })
    
  })}, [username]);

return (
  {profileData,Loading}

);
}