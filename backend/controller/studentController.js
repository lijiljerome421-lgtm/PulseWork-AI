import bcrypt from "bcryptjs";
import Student from "../model/Student.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";
import logger from "../utils/logger.js";



// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    logger.info("Fetched all students successfully");
    res.status(200).json(students);
  } 
  catch (err) {
    logger.error(err.message);
    res.status(500).json({ message: err.message });
  }
};

export const loginStudent = async (req, res, next) => {
  try {
    const student = await Student.findOne({
      email:req.body.email
    }).select("+password");

    if(!student){
      return res.status(404).json({ message:"Student not found" });
    }
    
    const isMatch=await bcrypt.compare(
      req.body.password,student.password
    )

    if(!isMatch){
      return res.status(401).json({ message:"Invalid Password" });
    }

    logger.info("Student logged in",{
        studentId:student._id,
        email:student.email
})

  //create jwt token if password is crct
  const token=jwt.sign(
    {id:student._id ,name:student.name,role:student.role},
    process.env.JWT_SECRET,
    {expiresIn:'1d'}
  )

  //store token in httpcookie (frontend)
  res.cookie("token",token,{
    httpOnly:true,
    // secure:process.env.NODE_ENV === "production", after deployment https aavum so
    secure:true,
    sameSite:"none",
    maxAge:24*60*60*1000 //1day
  });

    res.json({
      success:true,message:"Login Successful"
    })

  } 
  catch (error) {
    next(error);
  }
};

export const getProfile=async(req,res)=>{
  try{
    const student=await Student.findById(
      req.user.id
    ).select("-password");

    res.json({
      success:true,student
    })
  }catch(error){
     res.status(500).json({ message: error.message });
  }

};


// POST - Add student
// export const addStudent = async (req, res) => {
//   try {
//     const student = await Student.create(req.body);
//     res.status(201).json(student);
//   } catch (err) {
//     res.status(400).json({ message: err.message });
//   }
// };

export const registerStudent=async(req,res)=>{
    try{
        const hashedPassword=await bcrypt.hash(req.body.password,10);
        const student=await Student.create({
            name:req.body.name,
            email:req.body.email,
            department:req.body.department,
            age:req.body.age,
            password:hashedPassword,
            role:"admin"
        });
        res.status(201).json({
            "message":"Student registered successfully",
            student
        });
    }catch(err){
        res.status(500).json({message:err.message});
    }
};

// export const loginStudent=async(req,res)=>{

// }

export const addStudent = async (req, res) => {
  try {
    let imageURL = "";
    let imagePublicId = "";
    if (req.file) {
      const result=await uploadToCloudinary(req.file.buffer);
      imageURL=result.secure_url;
      imagePublicId=result.public_id;
    }

      const student = await Student.create({
        name: req.body.name,
        email: req.body.email,
        department: req.body.department,
        age: Number(req.body.age),
        password:await bcrypt.hash(req.body.password,10),
        image:imageURL,
        imagePublicId:imagePublicId
      });

      logger.info("Student added",{
        studentId:student._id})

      if(!student){
        return res.status(400).json({ message: "Failed to create student" });
      }else{
        return res.status(201).json({
          message: "Student created successfully",
          student
        });
      }

    }
    // else{
    //   return res.status(400).json({ message: "No file uploaded" });
    // }
  
  catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// GET one student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

        logger.info("Student updated",{
        studentId:student._id})

  res.status(200).json(student);
  } 
  catch (err) 
  {
    res.status(500).json({ message: err.message });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    logger.info("Student deleted",{
        studentId:student._id})

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};















// import Student from "../model/Student.js";
// //Student aa schema rules 

// //get student
// export const getStudents=async(req,res)=>{
//     try{
//         const students=await Student.find();
//          //Studentunnu data find cheyya
//         res.status(200).json(students);
//     } 
//     catch(err){
//         res.status(500).json({
//             message:err.message
//         })
//     }
// }

// //add student
// export const addStudent=async(req,res)=>{
//     try{
//         const student=await Student.insertOne(req.body);
//         res.status(200).json(student);
//     }
//     catch(err){
//         res.status(500).json({
//         message:err.message
//     });
//     }
// }

// //single data get
// export const getStudent=async(req,res)=>{
//     try{
//     const student=await Student.findById(req.params.id);
//     if(!student){
//         res.status(404).json({
//             message:"student not found"
//         })
//     }
//     res.status(201).json(student);
//     }
//     catch(err){
//         res.status(500).json({
//         message:err.message
//     });
//     }
// }

// //update student
// export const updateStudent=async(req, res)=>{
//     try{
//     const student=await Student.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         {new:true,runVaidators:true}
//     );

//     if(!student){
//         res.status(404).json({
//             message:"student not found"
//         })
//     }
//     res.status(201).json(student);
//     }
//     catch(err){
//         res.status(500).json({
//         message:err.message
//     });
//     }
// }

// //delete student
// export const deleteStudent=async(req, res)=>{
//     try{
//     const student=await Student.findByIdAndDelete(req.params.id);

//     if(!student){
//         res.status(404).json({
//             message:"student not found"
//         })
//     }
//     res.status(201).json({
//         message:"student deleted successfully"
//     });
//     }
//     catch(err){
//         res.status(500).json({
//         message:err.message
//     });
//     }
// }


