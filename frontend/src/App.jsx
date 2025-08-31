import React, { useContext } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Signup from './pages/Signup'
import Home from './pages/Home'
import Login from './pages/Login'
import { userDataContext } from './context/userContext'

function App() {
  let {userData}=useContext(userDataContext)
  return (
    <Routes>
      <Route path='/' element={userData?<Home/>:<Navigate to="/login"/>}/>
      <Route path='/signup' element={userData?<Navigate to="/"/>:<Signup/>}/>
      <Route path='/Login' element={userData?<Navigate to="/"/>:<Login/>}/>
      <Route path='/Home' element={userData?<Navigate to="/"/>:<Home/>}/>
      <Route path='/Profile' element={userData?<Profile/>:<Navigate to="/profile"/>}/>
    </Routes>
    
  )                    
}

export default App

