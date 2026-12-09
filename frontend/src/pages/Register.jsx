import {useState} from "react";
import { registerStudent} from "../services/StudentApi";
function Register() {
    const [form,setForm]=useState({
        name:"",
        email:"",
        department:"",
        age:"",
        password:"",
    });
    const [error,setError]=useState("");

    const handleChange=(e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        setError("");
        try{
            await registerStudent(form);
            alert("Student registered successfully");
        }catch(error){
            setError(error.response?.data?.message || error.message || "Failed to register student");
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
                {error && <p role="alert">{error}</p>}
                <button type="submit">Register</button>
            
            </form>
        </div>
    )   
}    

export default Register;