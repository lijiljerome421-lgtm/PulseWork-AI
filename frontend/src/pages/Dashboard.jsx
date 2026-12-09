// import StudentCard from '@/components/StudentCard'
// import { Button } from "@/components/ui/button"
// import StudentDetails from '@/components/StudentDetails'
// import StudentForm from '@/components/StudentForm'
import { useEffect } from 'react'
import React from 'react'
import socket from "../services/socket"

function DashBoard(){
  // const[students,setStudents]=useState([]);

//   useEffect(()=>{
// document.title="Student count"+students.length
//   },[students])
// const addStudent=(student)=>{
//   setStudents([...students,student])
// }

//   return (
//     // <div className="shadow p-4">

//     //   <h2 className="mb-5 text-2xl font-bold">
//     //     Dashboard
//     //   </h2>

//     //   <div className="grid grid-cols-2 gap-8 shadow p-4">

//     //     <StudentCard
//     //       Name="Muthu"
//     //       roll="31"
//     //     />

//     //     <StudentCard
//     //       Name="Malai"
//     //       roll="26"
//     //     />
//     //     <Button>Add Student</Button>

//     //   </div>

//     // </div>
//     <>
//     <h1 className="text-lg font-bold shadow p-4 bg-blue-100 rounded-lg mt-2 mb-2 mx-2 my-2">DashBoard</h1>
//     <p className="text-lg font-semibold shadow p-4 bg-red-100 rounded-lg mt-2 mb-2 mx-2 my-2">Students count:{students.length}</p>
//     <StudentForm onAdd={addStudent}/>
//     <>
//     {students.map((s,index)=>(
//       <StudentDetails key={index} {...s}/>
//     )
//     )}
//     </>
    
//     </>

//   )


 return(
  <div>DAshBoard
    <h1>WElcome to Student Management System</h1>
  </div>
 )
}

export default DashBoard;