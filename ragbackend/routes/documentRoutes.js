import express from "express";

import {
    uploadDocument,
    askQuestion
} from "../controllers/documentController.js";

import upload from "../middeware/upload.js"

const router=express.Router();

// temp demo user
router.use((req,res,next)=>{
    req.userId="user_001";
    next();
});

// upload pdf
router.post("/upload",upload.single("file"),
uploadDocument
);

// ask question
router.post("/ask",askQuestion);

export default router;