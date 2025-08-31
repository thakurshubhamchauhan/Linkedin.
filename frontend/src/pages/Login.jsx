import logooo from "../assets/logooo.svg"
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { authDataContext } from '../context/AuthContext'
import axios from 'axios'
import { useState } from 'react'

function Login() {
 let {serverUrl}=useContext(authDataContext)
    let navigate=useNavigate()
  
      let [email,setEmail]=useState("")
       let [password,setPassword]=useState("")
       let [loading,setLoading]=useState(false)
       let [err,setErr]=useState("")

    const handleSignUp=async (e)=>{
        e.preventDefault()
        setLoading(true)
        try{
            let result = await axios.post(serverUrl+"/api/auth/login",{
                
                email,
                password
            },{withCredentials:true})
            console.log(result);
            setLoading(false)
            setErr("")
            setEmail("")
            setPassword("")
            
        }catch (error) {
            
            setErr(error.response.data.message)
            setLoading(false)
            

        }
    }
  return (
    <div className='w-full h-screen bg-white flex flex-col items-center justify-start gap-10 '>
      <div className='lg:p-[40px] p-[40px] w-full h-[80px] flex items-center '>
        <img src={logooo} alt="" />

      </div>
      <form className='w-[90%] max-w-[400px] h-[600px] md:shadow-xl flex flex-col justify-center  gap-4 bg-slate-300 p-10' onSubmit={handleSignUp}>
<h1 className='text-gray-900 text-[40px] font-semibold md-[29.9px]'>Sign In</h1>

<input  type='email' placeholder='Email' required className='w-[99.9%] h-[50px]  bottom-2 border-gray-800 px-[20px] py-[9.9px] rounded-md' value={email} onChange={(e)=>setEmail(e.target.value)}/>
<input type='password' placeholder='Password' required className='w-[99.9%] h-[50px] bottom-2 border-gray-800 text-[20px] px-[20px] py-[9.9px] rounded-md ' value={password} onChange={(e)=>setPassword(e.target.value)}  />
{err && <p>
    {err}
    </p>}
<button className='w-[99.9%] h-[50px] rounded-full text-blue-600 mt-[40px] bg-pink-950 ' disabled={loading}>{loading?"Loading...":"Sign In"}</button>
<p className='text-center cursor-pointer' onClick={()=>navigate("/signup")}>Create have an Accout ?<span className='text-blue-700'>Sign Up</span></p>

      </form>
    </div>
  )
}


export default Login
