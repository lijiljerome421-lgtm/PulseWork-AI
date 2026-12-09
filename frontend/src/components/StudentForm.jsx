import React from "react";
import { useForm } from "react-hook-form";
import {Button} from "@/components/ui/button";
import studentSchema from "@/lib/studentSchema";
import { zodResolver } from "@hookform/resolvers/zod";

//object destructuring or else we would've used 

const StudentForm=({addOn})=>{
    const{
        
        register,
        handleSubmit,
        reset,
        formState:{errors}  

    }=useForm({resolver: zodResolver(studentSchema)});

    const submit=(data)=>{
        addOn(data); //addOn gets called in dashboard
        reset();
    }

    return(
        <div>
         <form onSubmit={handleSubmit(submit)}> 
            <input  className="border border-gray-300 bg-yellow-100 rounded-md p-2 mb-2" type="text" placeholder="Enter your Name" {...register("name")}/>
            <p>{errors.name?.message}</p>

            <input className="border border-gray-300 bg-yellow-100 rounded-md p-2 mb-2" type="text" placeholder="Enter your Email" {...register("email")}/>
            <p>{errors.email?.message}</p>

            <input className="border border-gray-300 bg-yellow-100 rounded-md p-2 mb-2" type="text" placeholder="Enter your Age" {...register("age")}/>
            <p>{errors.age?.message}</p>

            <select className="border border-gray-300 bg-yellow-100 rounded-md p-2 mb-2" {...register("course")} placeholder="Enter course">
                <option value="">Select a course</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="CSBS">CSBS</option>
                <option value="EEE">EEE</option>
            </select>
            <p>{errors.course?.message}</p>


            <Button type="submit" >Submit</Button>

            </form>   
             </div>
    )
}

export default StudentForm;