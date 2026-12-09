import express from "express";
 //for creating routes
import helmet from "helmet";
import studentRouter from "./route/studentRouter.js";
import errorHandler from "./middleware/errorHandler.js";

import cookieParser from "cookie-parser";

import cors from "cors";

import aiRouter from "./route/aiRouter.js";

const app=express();

//Read cookies
app.use(cookieParser());

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials:true
}));

//read json data from requestBody
app.use(express.json());


//adding security headers
app.use(helmet());

app.use("/api/student",studentRouter);
app.use("/api/ai",aiRouter);

//simple API route
app.get("/api/students",(req,res)=>{
    res.json({
        "message":"student API"
    })
})

app.get("/health",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Backend is running"
    });
});


app.use(errorHandler)
export default app
