import dns from "node:dns";
dns.setServers(["8.8.8.8","1.1.1.1."])

import app from "./app.js";

import { createServer } from "node:http";
import { Server  } from "socket.io";

import dotenv from "dotenv"
dotenv.config();

import connectDB from "./config/db.js";

import socketAuth from "./middleware/socketAuth.js";

const PORT=process.env.PORT;

const server=createServer(app);

const io=new Server(server,{
    cors:{
        origin:process.env.CLIENT_URL,
        credentials:true   //ctrlleril ahn withCredentail use cheyya
    }
});

io.use(socketAuth);  //socketAuth middleware use cheyya

//when frontend cncts
io.on("connection",(socket)=>{         //.on is a event listener
    console.log("User connected:",socket.id);
    
    //when frontend disconnects
    socket.on("disconnect",()=>{
        console.log("User disconnected:")
    });
});

async function startServer(){
    await connectDB();

    server.listen(PORT,"0.0.0.0",()=>{
        console.log(`Server is running on port ${PORT}`);
    });
}
startServer();