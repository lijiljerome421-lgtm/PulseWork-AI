import React from 'react'
import {useState,useEffect} from 'react'
import {Button} from "@/components/ui/button";

import{
  getStudents,addStudent,updateStudent,deleteStudent
}from "../services/StudentApi.jsx";

// const allowedDomain="https://jsonplaceholder.typicode.com"

// const api=axios.create({
// baseURL:allowedDomain 
// })

//Domain whitelisting only alow approved domains

// api.interceptors.request.use((config)=>
//   {
//   const url=new URL(config.url,config.baseURL);

//   if(url.origin!==allowedDomain){
//     throw new Error("Request to unallowed domain");
//   }
//   return config;

//   }
// );

function Students (){
  const [students,setStudents]=useState([]);

  // const [name,setName]=useState("");
  // const [email,setEmail]=useState("");

  const[formData,setFormData]=useState({
    name:"",email:"",department:"",age:""
  });

  const [editId,setEditId]=useState(null);
  
  //Get fetch all students
  const fetchStudents=async()=>{
    try{
      const data=await getStudents();
      setStudents(data);
    }
    catch(error){
      console.log("Error fetching Students :",error);
    }
  };

  useEffect(()=>{
    fetchStudents();
  },[]);

  //Handle input changes
  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  }

  const handleSubmit=async(e)=>{
    e.preventDefault(); 
    // aa page reload aavand erikkan so submitokka 2 pravshym ittal duplicate value onnm varand erikkan
    try{
      const studentData={
        ...formData,
      age:Number(formData.age)
      };
      if(editId){
        await updateStudent(editId,studentData)
        alert("Student updated successfully");
      }else{
        await addStudent(studentData);
        alert("Student added successfully");
      }

      setFormData({
        name:"",email:"",department:"",age:""
        //ella valuesum back to empty aakunnu  
      });

      setEditId(null); //edit nadanna shesham athu null aakunu

      fetchStudents(); //display cheyyunu
    }
    catch(error){
      console.log(error);
      alert(error.response?.data?.message || "Something went wrong");
      //optional chaining
    }
  };


  //Cancel update
  const handleCancel=()=>{
    setEditId(null);
    setFormData({
        name:"",email:"",department:"",age:""
        //ella valuesum back to empty aakunnu  
      });
  }  

  //Edit Student
  const handleEdit=(student)=>{
    setFormData({
      name:student.name,
      email:student.email,
      department:student.department,
      age:student.age
    });
    setEditId(student._id)
  };

  //Delete Student
  const handleDelete=async(id)=>{
    try{
      await deleteStudent(id);
      alert("Student deleted successfully");
    
      fetchStudents();
    }catch(error){
      console.log(error);
      alert("Error deleting student");
    }
  }

  return(
    <div className='text-lg bg-orange-300 rounded-lg mb-5 mt-5 mx-5 p-5 '>
      <h1>Student Management System</h1>
      <h2>{editId ? "Update Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>

        <input className='bg-indigo-200 rounded mx-2'
           type="text"
           name="name"
           placeholder='Enter Name'
           value={formData.name}
           onChange={handleChange}
           required
        />  

        <br/><br/>

        <input className='bg-indigo-200 rounded mx-2'
           type="email"
           name="email"
           placeholder='Enter Email'
           value={formData.email}
           onChange={handleChange}
           required
        /> 

        <br/><br/>


        <input className='bg-indigo-200 rounded mx-2'
           type="name"
           name="department"
           placeholder='Enter Department'
           value={formData.department}
           onChange={handleChange}
           required
        /> 

        <br/><br/>

        <input className='bg-indigo-200 rounded mx-2 w-1/4'
           type="number"
           name="age"
           placeholder='Enter Age'
           value={formData.age}
           onChange={handleChange}
           min="18"
           max="50"
           required
        /> 

        <br/><br/>

        <Button type="submit" className='rounded-lg mt-2 mb-2'>
          {editId?"Update Student" : "Add Student"}
        </Button>

        {/* //if i want to cancel that update when i am changing */}
        {editId && (
          <Button type="button" onClick={handleCancel}>Cancel</Button>
        )}

      </form>

      <hr/> 
      <h2 className='text-xl font-bold'>Student List</h2>
      <table className='text-lg bg-green-300 rounded-lg mb-5 mt-5 mx-5 p-5 '>
        <thead className='text-lg bg-green-300 rounded-lg mb-5 mt-5 mx-5 p-5 ' >
          <tr  className='rounded-lg bg-pink-500 mb-5 mt-5 mx-5 p-5 '>
            <th className='px-4 py-2'>Name</th>
            <th className='px-4 py-2'>Email</th>
            <th className='px-4 py-2'>Department</th>
            <th className='px-4 py-2'>Age</th>
            <th className='px-4 py-2'>Actions</th>
          </tr>
        </thead>
        
        <tbody className='text-m bg-yelow-400 rounded-lg mb-5 mt-5 mx-5 p-5 bg-border-black-500'>
          {students.map((student)=>(
            <tr key={student._id}>
              <td className='px-4 py-2'>{student.name}</td>
              <td className='px-4 py-2'>{student.email}</td>
              <td className='px-4 py-2'>{student.department}</td>
              <td className='px-4 py-2'>{student.age}</td>
              <td>

                <Button onClick={()=>  handleEdit(student)}>
                  Edit</Button>

                <Button onClick={()=>handleDelete(student._id)}>Delete</Button>
              </td>
            </tr>
          ))}

        </tbody>
      </table>
    </div>
  )

}

//   const getStudents=async()=>{

//     try{
//       const response=await api.get("/users");
//       setStudents(response.data);
//     }
//     catch(error){
//       console.error("Error fetching students:",error);
//     }

//   };

//   //add students
//   const addStudents=async()=>{
//     try{
//       const response=await api.post("/users",{name:name,email:email});
//       setStudents([...students,response.data]);
//       // setEmail([...students,response.data]);
//       setName("");
//       setEmail("");
//     }
//     catch(error){
//       console.error("Error adding students:",error);
//     }
//   }

//   const updateStudents = async (id) => {
//   try {
//     const response = await api.put(`/users/${id}`, {name:name, email:email});

//     setStudents( students.map((student) =>
//       student.id === id ? response.data : student
//     ));    
//   }
//   catch (error) {
//     console.error("Error updating students:", error);
//   }
// };



//   return (
//     <div className='text-lg bg-fuchsia-700 rounded-lg mb-5 mt-5 mx-5 p-5 '>
//       <p className='font-bold'>Student Data</p>
//       <Button onClick={getStudents}>Get Students</Button>
//       <br/>
//       <br/>

//       <input className='bg-indigo-200 rounded mx-2'
//       type="text" placeholder='Enter name'
//       value={name}
//       onChange={(e) => setName(e.target.value)}     
//       />

//       <input className='bg-indigo-200 rounded mx-2'
//       type="email" placeholder='Enter email'
//       value={email}
//       onChange={(em) => setEmail(em.target.value)}     
//       />

//       <Button className='rounded-lg mt-2 mb-2' onClick={addStudents}>Add Students</Button>
      

//       <ul className='p-4 bg-amber-300 rounded-lg mt-2 mx-5'>
//     {students.map((student) => (
//     <li className='rounded-lg mt-2' key={student.id}>
//       {student.id}-{student.name}-{student.email}
//       <br/>
//       <Button onClick={() => setName(student.name)& setEmail(student.email)}>edit</Button>

//       <Button onClick={() => updateStudents(student.id)}>
//           update
//       </Button>
     
//     </li>
//        ))}
//     </ul>
    
//     </div>
//   )
// }

export default Students