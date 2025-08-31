import { connectionId } from "mongoose"
import Connection from "../models/connection"
import User from "../models/user.model"
export const sendConnection= async (requestAnimationFrame,res)=>{
    try{
let {id}=req.paeams
let sender=req.userId
let user=await User.findById(sender)

if(sender==id){
    return res.status(400).json({message:"you con not send request youeself"})
}
if(user.collection.includes(id)){
    return res.status(400).json({message:"you are alredy connected"})
}

let existingConnection=await Connection.findOne({
    sender,
    receiver:id,
    status:"pending"
    
})
if(existingConnection){
    return res.status(400).json({message:"request already exist"})
}
let newRequest=await Connection.create({
    sender,
    receiver:id
})
return res.status(200).json(newRequest)
    } catch (error) {
return res.status(500).json({message:"sendconnection error ${error}"})
    }

}
 export const acceptConnection=async (req,res)=>{
    try {
        let {collectionId}=req.params
        let connection=await Connection.findById(connectionId)

        if(!connection ){
            return res.status(400).json({message:"connection does not exist"})
        }
        if(connection.status!="pending"){
            return  res.status(400).json({message:"connection does not exist"})
        }
        connection.status="accepted"
       await connection.save()
       await User.findByIdAndUpdate(req.userId,{
        $addToSet:{connection:connection.sender._id}
       })
       await User.findByIdAndUpdate(connection.sender._id,{
        $addToSet:{connection:connection.userId}
       })
       return res.status(200).json({message:"connection accepted"})
    } catch (error) {
       return res.status(500).json({message:"connection accepted error"}) 
    }
}


 export const rejectConnection=async (req,res)=>{
    try {
        let {collectionId}=req.params
        let connection=await Connection.findById(connectionId)

        if(!connection ){
            return res.status(400).json({message:"connection does not exist"})
        }
        if(connection.status!="pending"){
            return  res.status(400).json({message:"connection does not exist"})
        }
        connection.status="rejected"
       await connection.save()
    
       return res.status(200).json({message:"connection rejected"})
    } catch (error) {
       return res.status(500).json({message:"connection reject error"}) 
    }
}

 export const removeConnection=async (req,res)=>{
    try {
        let myId=req.userId
        let otherUserId= req.params.userId;

        
        
       await User.findByIdAndUpdate(myId,{ $pull: { connection: otherUserId}});
       await User.findByIdAndUpdate(otherUserId,{ $pull: { connection: myId}});
    
   return     res.json({message:"connection removed successfully"});
    } catch (error) {
 return res.status(500).json({message:"removeconnection  error"}) 
    }
};


export const getConnectionRequests = async (req,res) =>{
    try {
        const userId = req.userId;
        const request = await Connection.find({ receiver: userId, status:"pending"}).populate("sender","firstName lastNmae email userName profileImage headline")

        return res.status(200).json(request);
    } catch (error) {
        console.log("Error in getConnectionRequests controller:",error)
        return res.status(500).json({message:"Server error"});
        
    }

};
