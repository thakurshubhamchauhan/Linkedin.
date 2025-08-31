import React from 'react'
import Nav from '../components/Nav'

import { PiPlusBold } from "react-icons/pi";
import { FaCamera } from "react-icons/fa";
import { FaPenAlt } from "react-icons/fa";
import EditProfile from '../components/EditProfile';
import { useState } from 'react';
import { useContext } from 'react';
import { userDataContext } from '../context/userContext';
import { RxCross1 } from "react-icons/rx";
import myphoto from "../assets/myphoto.jpg";
import myphoto2 from "../assets/myphoto2.jpg"
import mern from "../assets/mern.jpg";

import { FaVideo } from "react-icons/fa";
import kk from "../assets/kk.jpg";
import kk4 from "../assets/kk4.jpg";
import dd  from "../assets/dd.jpg";
import shu from "../assets/shu.jpg";






function Home() {
  let { userData, setUserData, edit, setEdit } = useContext(userDataContext)
  let [uploadPost, setUploadPost] = useState(false)


  return (
    <div className='w-full min-h-[99.9vh]  bg-white flex items-start justify-center gap-[20px] pt-[99.9px] px-[20px] flex-col lg:flex-row relative'>
      {edit && <EditProfile />}

      <Nav />
  
    
      <div className='w-full lg:w-[25%] min-h-[200px] bg-[white] shadow-lg rounded-lg relative  '>
        <div className='w-[99.9%] h-[99.9px] bg-gray-400 rounded overflow-hidden flex items-center justify-center  ' onClick={() => setEdit(true)}>

          <img src={mern} alt="" className='w-full' />
          <FaCamera className='absolute right-[24px] top-[9px] w-[25px] h-[25px] text-gray-900 cursor-pointer  ' />
        </div>
        <div className='w-[80px] h-[90px] rounded-full overflow-hidden items-center justify-center absolute top-[60px] left-[29px] cursor-pointer ' onClick={() => setEdit(true)}>
          <img src={myphoto} alt='' className='w-[90px] rounded-[59%]  ' />

        </div>
        <div className='w-[50px] h-[60px]  absolute top-[90px] left-[75px] flex justify-center items-center cursor-pointer'>
          <PiPlusBold />

        </div>

        <div className='mt-[40px]'>
          <b className=' m-[20px] left-11 mt-[52px]'>SHUBHAM CHAUHAN</b>
          <br />
          <b className=' right-10 pl-5'>MERN DEVELOPER</b>
          <p className=' left-19  right-10 text-green-700 pl-5 '>BIJNOR UP-20</p>
          <button className='w-[99.9%] my-[9.9px] h-[40px] rounded-full border-2 border-blue-600 text-blue-700 flex items-center justify-center gap-5' onClick={() => setEdit(true)} >View Profile<FaPenAlt /></button>
        </div>

      </div>
      {uploadPost &&
        <div className='w-full h-full bg-black absolute z-[99.9] top-0 opacity-[0.5] left-0'>



          <div className='w-[90%] max-w-[500px] h-[542px] bg-emerald-950 shadow-lg rounded-lg absolut z-[900]  m-[70px] top-[20px] '>
            <div className='absolute top-[20px] right-[200px] cursor-pointer ' onClick={() => setEdit(true)} >
              <b><RxCross1 className=' w-[25px] h-[25px] cursor-pointer  font-bold bg-slate-900' /></b>

            </div>
            <RxCross1 className='h-[90px] w-[29px] font-bold m-[60px] left-[00px] text-black  ' />

            <b className=' flex text-center m-[90px] text-white'>Education 🎓
              Completed B.Sc. from Bhagwant Institute of Technology, Muzaffarnagar (affiliated to Chaudhary Charan Singh University).
              Completed a Web Designing Course from Ducat, Noida.
              Currently Learning: MERN Stack (MongoDB, Express.js, React, Node.js) and also interested in AI integration + Python Full Stack

              To become a MERN Stack Developer with AI knowledge
              Preparing for Front-end developer jobs (entry-level) and later full MERN Stack + AI Developer
              Personal Info ℹ️
              Name: Shubham Chauhan
              Location: Bijnor, Uttar Pradesh
              Contact: 9027173541

            </b>
            <div className='w-[80px] h-[90px] rounded-full overflow-hidden items-center justify-center absolute top-[180px] left-[280px] cursor-pointer gap-20' onClick={() => setEdit(true)}>

              <img src={myphoto2} alt='' className='w-[100px] rounded-full] p-[4px] ' />


            </div>
          </div>
          <div>
            
          </div>


        </div>}
      {/* 
<div className='w-full h-full bg-black absolute z-[99.9] top-0 opacity-[0.5] left-0'>

  

<div className='w-[90%] max-w-[500px] h-[542px] bg-emerald-900 shadow-lg rounded-lg absolut z-[900]  m-[70px] top-[20px] '>
   <div className='absolute top-[20px] right-[200px] cursor-pointer ov' >
            <b><RxCross1 className=' w-[25px] h-[25px]  font-bold bg-slate-900' /></b>

          </div>
<RxCross1  className='h-[90px] w-[29px] font-bold m-[60px] left-[00px] text-blue-950  ' />

 <b className=' flex text-center m-[90px] text-white'>Education 🎓
Completed B.Sc. from Bhagwant Institute of Technology, Muzaffarnagar (affiliated to Chaudhary Charan Singh University).
Completed a Web Designing Course from Ducat, Noida.
Currently Learning: MERN Stack (MongoDB, Express.js, React, Node.js) and also interested in AI integration + Python Full Stack

To become a MERN Stack Developer with AI knowledge
Preparing for Front-end developer jobs (entry-level) and later full MERN Stack + AI Developer
Personal Info ℹ️
Name: Shubham Chauhan
Location: Bijnor, Uttar Pradesh
Contact: 9027173541

</b> */}


      {/* <div className='w-[80px] h-[90px] rounded-full overflow-hidden items-center justify-center absolute top-[150px] left-[280px] cursor-pointer gap-9'  onClick={()=>setEdit(true)}>
            <img src={myphoto} alt='' className='w-[100px]   '/>
            
          
</div>
</div>
<div>
</div>


</div> */}

      <div className='w-full lg:w-[50%] min-h-[200px] bg-white shadow-lg rounded-lg '>
        <div className='w-full  h-[99.9px] bg-slate-400 shadow-lg rounded-lg flex items-center justify-center gap-[9.9px]'>
          <img src={myphoto} alt='' className='w-[94px] rounded-[49%]  ' />
          <button className='w-[80%] h-[60px] border-gray-600 border-2 rounded-full flex items-center justify-start px-[20px] hover:bg-purple-200' onClick={() => setUploadPost(true)}>Start a Post</button>

        </div>
        <h1 className='p-[40px] w-[60px] h-[90px]'>< FaVideo /><p className='bg-slate-600 text-[20px]'>videos </p> </h1>
        <br />

<h1 className='p-[20px]'></h1>
<img src={kk} alt="" className='w-[99.9%] p-[9px] bg-slate-100 shadow-lg hover:bg-slate-400'  />
<img src={kk4} alt="" className='w-[99.9%] p-[9px] bg-slate-100 shadow-lg '  />
<img src={dd} alt="" className='w-[99%] p-[9px] bg-slate-100 shadow-lg '  />
<img src={shu} alt="" className='w-[99%] p-[9px] bg-slate-100 shadow-lg '  />

      </div>
      

      <div className='w-full lg:w-[25%] min-h-[200px] bg-[white] shadow-lg'>
        <p>

          
        </p>
      </div>
    </div>
  )
}

export default Home
