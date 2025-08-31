import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import connectionRouter from "./controllers/connection.routes.js"

dotenv.config()

let app=express()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
let port=process.env.PORT  || 5000
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/connection",connectionRouter)



// app.get("/",(req,res)=>{
//     res.send("hello shubham")
// })
app.listen(port,()=>{
    connectDb()
    console.log("server started");
})

//http://localhost:8000/api/auth/signup