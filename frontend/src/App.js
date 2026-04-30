import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
function App() {
 const navigate=useNavigate()
  const [password,setpassword]=useState("")
  const [user,setuser]=useState("")
 function inputuser(evt){
      setuser(evt.target.value)
 }
 function inputpass(evt){
      setpassword(evt.target.value)
 }
  function check(){
  var logindetails=axios.get(`https://netflix-backend-8wji.onrender.com/login?username=${user}&pass=${password}`)
    logindetails.then(function(data){
      if(data.data===true)
      {
        navigate("/success")
      }
    })
  }
  return (
      <div className="bg-gradient-to-r from-black to-red-700 h-screen w-screen flex flex-col justify-center items-center">
         <div className="flex flex-col gap-3 items-center ">
          <h1 className="text-white  text-3xl font-bold">Enter your info to log in</h1>
        <input className="bg-transparent border border-gray-600 text-white md:border-gray-500 w-72" name="username" type="text" placeholder="Username" onChange={inputuser} />
        <input className="bg-transparent border border-gray-600 text-white md:border-gray-500 w-72" name="pass" type="text" placeholder="Password"  onChange={inputpass}/>
        <button className="bg-red-600 text-white p-1 rounded w-72" onClick={check}>Login</button>
        <p className="text-gray-500">demo: username:admin / 123</p>
    </div>
    </div>
  )
}
export default App