import express from "express"
import { sendConnection } from "./connection.controllers.controllers.js"
import isAuth from "../middlewares/isAuth.js"
import { acceptConnection, getConnectionRequests, rejectConnection, removeConnection } from "./connection.controllers.js"
let connectionRouter=express.Router()

connectionRouter.get("/send/:id",isAuth,sendConnection)
connectionRouter.get("/accept/:connectionId",isAuth,acceptConnection)
connectionRouter.get("/reject/:connectionId",isAuth,rejectConnection)
connectionRouter.get("/remove/:userId",isAuth,removeConnection)

connectionRouter.get("/requests",isAuth,getConnectionRequests)
export default connectionRouter
