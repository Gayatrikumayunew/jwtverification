import {Router} from "express"
import * as authController from './auth.controller.js' 

const authRouter=Router();
//api for registration
authRouter.post("/register",authController.register)
//api for get my idendity
authRouter.get("/getme",authController.getme)

export default authRouter