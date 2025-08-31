import React, { useContext, useState } from 'react'
import logo2 from "../assets/logo2.png"
import { IoSearch } from "react-icons/io5";
import { IoHome } from "react-icons/io5";
import { FaUserGraduate } from "react-icons/fa6";
import { IoNotificationsSharp } from "react-icons/io5";
import dp from "../assets/dp.webp"
import { authDataContext } from '../context/AuthContext';
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';
import UserContext, { userDataContext } from '../context/userContext';
import myphoto from "../assets/myphoto.jpg"
import ff from "../assets/ff.jpg"
import ff2 from "../assets/ff2.jpg"
import ff4 from "../assets/ff4.jpg"
function Nav() {
  let {serverUrl}=useContext(authDataContext)
  let {userData,setUserData}=UserContext(userDataContext)
  let [showPopup,setShowPopup]=useState(false)
  let navigate=useNavigate()
  const handleSignOut=async ()=>{
    try {
let result =await axios.get(serverUrl+"/api/auth/logout",{withCredentials:true})
navigate("/login")
setUserData(null)
console.log(result);


    } catch (error) {
console.log(error);


    }
  }
  return (
    <div className='w-full h-[80px] bg-[white] fixed top-0 shadow-lg flex justify-between md:justify-around items-center px-[9.9px] left-0 z-[80] ' >
        <div className='flex justify-center gap-[9.9px] md:justify-around items-center px-[9.9px]'>
        <div className='flex justify-center items-center gap-[9.9px] md:justify-around  px-[9.9px]'>
            <div onClick={()=>{
              setActiveSearch(false)
              navigate("/")
            }}
            >
            <img src={logo2}alt=" " className='w-[60px] m-[20px] rounded-[99.9%]'onClick={()=>{
              setActiveSearch(false)
              navigate("/")}}/>
            </div>
        
        <form className='w-[200px] h-[45px] bg-[#453337] flex items-center gap-[20px] px-[9.9px] py-[5px] rounded-md'>
<div ><IoSearch className='w-[25px] h-[22px] text-gray-600  '/></div>
<input type='text' className='w-[80%] h-full bg-transparent outline-none border-0 text-gray-950 p-[9.9px]' placeholder='search users...' text-black/>
        </form>
      </div>
      <div className='flex justify-center items-center gap-[60px] relative'>
      <div className='flex justify-center items-center gap-[40px] relative'>
        {showPopup &&<div className='w-[250px] h-[305px] lg-pink shadow-lg absolute top-[120px] rounded-lg p-[20px] gap-[5px]'>
         <div className='lg:flex flex-col items-center justify-center text-gray-700  m-[50px]  ' >
            <img src={myphoto} alt='' className='w-[60px] rounded-[59%] m-[9.9px]'/>
            
            
            <b className='text-[9.4px] text-gray-900 rounded-lg font-semibold'>SHUBHAM CHAUHAN</b>
            
            
            <button className='w-[99.9%] h-[40px] rounded-full border-2 border-blue-600 text-blue-700' onClick={()=>navigate("/profile")}>View Profile</button>
            <br/>
            <div className='w-full h-[4px] bg-gray-800 '></div>
                 <div className='flex w-full items-center justify-start text-gray-700 m-[9px] gap-[6px]'>
            <FaUserGraduate  className='w-[20px] h-[20px] text-gray-700'/> 
            <br/>
          <b>Networks</b>
          
          
        </div>
        <button className='w-[99.9%] h-[40px] rounded-full border-2 border-red-600 text-red-700'onClick={()=>navigate("/")}>Sign Out</button>
        </div> 
        </div>
        }
        {/* <div className='w-[250px] h-[305px] lg-pink shadow-lg absolute top-[120px] rounded-lg p-[20px] gap-[5px]'>
         <div className='lg:flex flex-col items-center justify-center text-gray-700  m-[50px]  ' >
            <img src={dp} alt='' className='w-[70px] rounded-[59%] m-[9.9px]'/>
            <b className='text-[9.4px] text-gray-900 rounded-lg font-semibold'>SHUBHAM CHAUHAN</b>
            
            
            <button className='w-[99.9%] h-[40px] rounded-full border-2 border-blue-600 text-blue-700'>View Profile</button>
            <br/>
            <div className='w-full h-[4px] bg-gray-800 '></div>
                 <div className='flex w-full items-center justify-start text-gray-700 m-[9px] gap-[6px]'>
            <FaUserGraduate  className='w-[20px] h-[20px] text-gray-700'/> 
            <br/>
          <b>Networks</b>
          
          
        </div>
        <button className='w-[99.9%] h-[40px] rounded-full border-2 border-red-600 text-red-700'onClick={handleSignOut}>Sign Out</button>
        </div>
        
        
        </div> */}

      <div className='lg:flex flex-col items-center justify-center text-gray-700 hidden p-[20px] m-[40px]'>
        <IoHome className='w-[24px] h-[24px] text-gray-700' />
          <div>Home</div>

      </div>
        <div className='lg:flex flex-col items-center justify-center text-gray-700 m-[40px] hidden'>
            <FaUserGraduate  className='w-[24px] h-[24px] text-gray-700'/> 
            <div>My Networks</div>
        </div>
        <div className='lg:flex flex-col items-center justify-center text-gray-700 m-[40px] '>
            <IoNotificationsSharp className='w-[24px] h-[24px] text-gray-700 '/>
            <div className='lg:flex hidden'>Notifications</div>
        </div>
        <div className='lg:flex flex-col items-center justify-center text-gray-700 gap-[50px] m-[40px] hidden cursor-pointer' onClick={()=>setShowPopup(prev=>!prev)}>
            <img src={myphoto} alt='' className='w-[50px] rounded-[59%] '/>
            
        </div>
        <div>
          {/* <img src={ff} alt="" className='m-[20px] flex'/>
          <img src={ff2} alt='' className='m-[20px] flex'/>
          <img src={ff4} alt='' className='m-[20px] flex '/> */}
        

                  </div>
      </div>
    </div>
    </div>
    </div>
  )
}

export default Nav
