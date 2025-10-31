import express from "express";
import protect from "../middleware/authMiddleware.js";
import { enhanceJobDesccription, enhanceProfessionalSumamry,uploadResume } from "../controllers/aiController.js";


const aiRouter=express.Router();

aiRouter.post("/enhance-pro-sum",protect,enhanceProfessionalSumamry);
aiRouter.post("/enhance-job-desc",protect,enhanceJobDesccription);
aiRouter.post("/upload-resume",protect,uploadResume);

export default aiRouter;