import {io} from "socket.io-client";
import { useEffect } from "react";

const socket=io(import.meta.env.VITE_SOCKET_URL,{
    withCredentials:true ,
    autoConnect:false
    
});
socket.on("connect",()=>{
    console.log("Connected to server:",socket.id)
  });
  socket.on("connect_error",(error)=>{
    console.error("Connection error:",error.message);
  });

export default socket;