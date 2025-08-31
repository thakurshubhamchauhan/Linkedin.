import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";


export const signUp = async (req,res)=>{
    module.exports = { signUp }
    try {
let {firstname,lastname,username,email,password}=req.body;
let existEmail = await User.findOne({ email });
if(existEmail) {
    return res.status(400).json({message:"email already hai bhai "});
}

let existUsername= await User.findOne({ username });
if ( existUsername ){
    return res.status(400).json({message:"userName already hai bhai "});
}
//pass length check
if(password.length < 9){
    return res.status(400).json({message:"password must be at least 9 characters"});
}
//hash pass.
let hashedPassword = await bcrypt.hash(password,9);
//user create..
let user = await User.create({
firstname,
lastname,
username,
email,
password: hashedPassword 
});
//generate token
let token=await genToken(user._id);
res.cookie("token",token, {
    httpOnly:true,
    maxAge:9*24*60*60*1000,
    semeSite:"strict",
    secure:process.env.NODE_ENVIRONMENT==="production"
})

return res.status(201).json(user);
    } catch(error){
         console.log(error);
        return res.status(500).json({ message:"signUp error" });
       
    }

};

export const login=async (req,res)=>{
    try {
        const {email,password}=req.body
let user=await User.findOne({ email });
if(!user) {
    return res.status(400).json({message:"user does not exist ! "});
}

const isMatch=await bcrypt.compare(password,user.password)
if(!isMatch){
    return res.status(400).json({message:"incorrect password"})
}

//generate token
let token=await genToken(user._id);
res.cookie("token",token, {
    httpOnly:true,
    maxAge:9*24*60*60*1000,
    semeSite:"strict",
    secure:process.env.NODE_ENVIRONMENT==="production"
})

return res.status(200).json(user);
    } catch (error) {
         console.log(error);
        return res.status(500).json({ message:"login error" });
    }
}

export const logOut=async (req,res)=>{
    try {
          res.clearcookie("token")
          return res.status(200).json({message:"log out successfully"})
    } catch(error) {
        console.log(error);
        return res.status(500).json({message:"logout error"})
    }
}