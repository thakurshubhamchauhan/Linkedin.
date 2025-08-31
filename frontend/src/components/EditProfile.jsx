import React from 'react'
import { useContext } from 'react';
import { RxCross1 } from "react-icons/rx";
import { userDataContext } from '../context/userContext';
import dp from "../assets/dp.webp"
import { BiHappyBeaming } from "react-icons/bi";
import { useRef } from 'react';
import myphoto from "../assets/myphoto.jpg";
import myphoto2 from "../assets/myphoto2.jpg"


function EditProfile() {
  let { edit, setEdit, userData, setUserData } = useContext(userDataContext)
  //   const profileImage = useeef(null);
  // const coverImage = useref(null);
  // const [firstName,setFirstName]=useState(userData.firstName || "")
  // const [lastName,setLastNmae]=useState(userData.lastName || "")
  // const [userName,setUserNmae]=useState(userData.userName || "")
  // const [headline,setHeadline]=useState(userData.headline || "")
  // const [location,setLocation]=useState(userData.location  || "")
  // const [gender,setGender]=useState(userData.gender || "")

  const profileImage=useRef()
  const coverImage=useRef()
  
  return (

    <div className='w-full h-[99.9vh] fixed top-0  z-[100] flex justify-center items-center '>
      
    {/* <input type='file' accept='image/*' hidden ref={profileImage}/> */}
     {/* <input type='file' accept='image/*' hidden ref={coverImage}/> */}
     <input type='file' accept='/image/*'hidden ref={profileImage}/>
      <input type='file' accept='/image/*'hidden ref={coverImage}/>

      <div className='w-full h-full bg-black opacity-[0.6] absolute top-0 left-0 '></div>
      <div className='w-[80%] max-w-[500px] h-[620px] bg-white relative overflow-auto z-[200] shadow-lg rounded-lg p-[9.9px] '>
        <div className='absolute top-[20px] right-[20px] cursor-pointer ov' onClick={() => setEdit(false)}>
          <RxCross1 className=' w-[25px] h-[25px] text-gray-950 font-bold' />
        </div>
        <div className='w-full h-[160px] bg-gray-500 rounded-lg mt-[40px] overflow-hidden ' onClick={()=>coverImage.current.click()}>
          <img src={myphoto2} alt="" className='' />
          <BiHappyBeaming className='absolute right-[20px] top-[60px] w-[25px] h-[40px] text-white cursor-pointer'/>


        </div>

        <div className='lg:flex flex-col items-center justify-center text-gray-700  m-[50px] absolute top-[97px] ml-[9px]' >
         <img src={myphoto} alt="" className='w-[80px] rounded-[69%] m-[9.9px] h-[90px]' /></div>
         {/* <img src={myphoto} alt="profile" className='w-[200px] h-[200px] rounded-full border' /> */}
      
<form className='w-full flex flex-col items-center justify-center gap-[20px] mt-[50px] '>

  <input type='text' placeholder='fistName'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600'/>
  <input type='text' placeholder='lastName'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600' />
  <input type='text' placeholder='userName'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600'/>
  <input type='text' placeholder='location'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600'/>
  <input type='text' placeholder='gender (male/female/other) '  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600'/>
    <input type='email' placeholder='email'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600'/>
  <input type='number' placeholder='phone'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-600' />

  <input type='password' placeholder='password'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-700'/>
  <input type='education' placeholder='Education'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-800'/>
   <input type='text' placeholder='field of Study'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-800'/>
 <input type='number' placeholder='Add Experience'  className='w-full h-[50px] outline-none border-gray-700 px-[9.9px] py-[5px] text-[20px] border-2 rounded-lg hover:bg-slate-800'/>

<div>
  
  <b>Complet Process he/she</b>
</div>

</form>

    </div>
    </div>

  )
}

export default EditProfile

