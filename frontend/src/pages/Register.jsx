import {useState} from "react";
import { registerStudent} from "../services/StudentApi";
import { de } from "zod/locales";
import { deepPartial } from "zod";
function Register() {
    const [form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:"",
    });

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await registerStudent(form);
            alert("Student registered successfully");
        }catch(error){
            alert("Failed to register student");
        }
    } 
    return(
        <div className="container mt-5">
            <form onSubmit={handleSubmit}>

                <input name="name" placeholder="Name" onChange={handleChange} required/>
                <input name="email" type="email" placeholder="Email" onChange={handleChange} required/>  
                <input name="department" placeholder="Department" onChange={handleChange} required/>
                <input name="age" type="number" placeholder="Age" onChange={handleChange} required/>
                <input name="password" type="password" placeholder="Password" onChange={handleChange} required/>
                <button type="submit">Register</button>
            
            </form>
        </div>
    )   
}    

export default Register;