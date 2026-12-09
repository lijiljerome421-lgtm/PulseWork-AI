import axios from "axios";
const API_URL=`${(import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "")}/api/student`;


//GEt students
export const getStudents=async()=>{
    const response=await axios.get(API_URL);
    return response.data;
};

//POST-Add student
export const addStudent=async(student)=>{
    const response=await axios.post(API_URL,student,{withCredentials:true});
    return response.data;
}

export const updateStudent=async(id,student)=>{
    const response=await axios.put(`${API_URL}/${id}`,student,{withCredentials:true});
    return response.data;
}

export const deleteStudent=async(id)=>{
    const response=await axios.delete(`${API_URL}/${id}`);
    return response.data;
}

export const registerStudent=async(student)=>{
    const response=await axios.post(`${API_URL}/register`,student,{withCredentials:true});
    return response.data;
}



export const loginStudent=async(student)=>{
    const response=await axios.post(`${API_URL}/login`,student,{withCredentials:true});
    return response.data;
}

export const getProfile=async()=>{
    const response=await axios.post(`${API_URL}/profile`,{withCredentials:true});
    return response.data;
}

export const sendAImessage=async()=>{
    const response=await api.post("/ai/ask",{message:message},{withCredentials:true});
    return response.data;
}
