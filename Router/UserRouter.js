import express from "express";
import { LoginUser, reqestUser } from "../Controller/UserController.js";

const userRouter=express.Router();

userRouter.post("/",reqestUser);
userRouter.get("/user",LoginUser);



export default userRouter;