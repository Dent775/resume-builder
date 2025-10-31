import express from "express"
import {loginUser, registerUser } from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";
import { getUserResumes } from "../controllers/resumeController.js";

const userRouter=express.Router();

userRouter.post("/register",registerUser);
userRouter.post("/login",loginUser);
userRouter.get("/data",protect,registerUser);
userRouter.get("/resumes",protect,getUserResumes);

export default userRouter;