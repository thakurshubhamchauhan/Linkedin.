import React, { Children, createContext, useContext, useEffect, useState } from "react"
import { autDataContext } from './AuthContext'
import axios from 'axios'

export const userDataContext=createContext()
function userContext({Children}){
    let [userData,setUserData]=useState(null)
    let {serverUrl}=useContext(autDataContext)
    let [edit,setEdit]=useState(false)
    const getCurrrentUser=async ()=>{
        try {
            let result=await axios.get(serverUrl+"/api/user/currentuser",
                {withCredentials:true})
                setUserData(result.data)
        } catch (error) {
            console.log(error);
            setUserData(null)

        }
    }
}

useEffect(()=>{
    getCurrrentUser()
},[])
const value={
    userData,setUserData,edit,setEdit 
}
return (
    <div>
        <userDataContext.Provider value={value}>
            {Children}
        </userDataContext.Provider>

    </div>
)


export default useContext