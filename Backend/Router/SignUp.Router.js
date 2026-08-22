import {Router} from "express";
import { body } from "express-validator";
import authController from "./../Controller/authController.js"
const { authSinup, authSignin } = authController
const router  = Router();

router.post('/singUp',[
body("email").isEmail().isLength({min:6,max:22}).withMessage("Email is not valid"),
body("password").isLength({min:8},{max:32}).withMessage("password must be at least 8 charater"),
body("firstname").isLength({min:3,max:121}).withMessage("Firstname must be at least 3 character"),
body("lastname").isLength({min:3,max:212}).withMessage("Lastname must be at least 3 character"),
body("gender").isIn(["male","female","other"]).withMessage("gender must be one of `male` `female` `other`")
],authSinup)

router.post("/signIn",[
body("email").isEmail().isLength({min:6,max:22}).withMessage("Email must be at least 6 character"),
body("password").isLength({min:8},{max:22}).withMessage("password must be at least 8 character")    
],authSignin)



export default router