
import { Router } from "express";
import {
  getStudents,
  addStudent,
  getStudent,
  updateStudent,
  deleteStudent,
  loginStudent,
  registerStudent,
} from "../controller/studentController.js";

const router = Router();

router.post("/register", registerStudent);
router.post("/login", loginStudent);

router.get("/", getStudents);
router.post("/", addStudent);
router.get("/:id", getStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;











// import {Router }from "express";
// import {
//     getStudents,
//     addStudent,
//     getStudent,
//     updateStudent,
//     deleteStudent,
//     loginStudent
// } from "../controller/studentController.js";

// import validateSchema from "../middleware/validateSchema.js";
// import upload from "../middleware/upload.js";

// import authMiddleware from "../middleware/authMiddleware.js";
// import { getProfile } from "../controller/studentController.js";    

// import roleMiddleware from "../middleware/roleMiddleware.js";

// import {registerStudent} from "../controller/studentController.js";

// const router = Router();

// //router.get("/profile", authMiddleware, getProfile);

// //router.get("/", getStudents);

// router.post("/", addStudent);
// router.get("/:id", getStudents);
// router.put("/:id",updateStudent);
// router.delete("/:id", deleteStudent);
// router.get("/:id", getStudent);


// //router.post("/", upload.single("file"), validateSchema, addStudent);

// // router.post("/",authMiddleware,roleMiddleware("admin"),addStudent);

// // router.get("/",authMiddleware,roleMiddleware("admin","student"),getStudents);


// // router.put("/:id", authMiddleware,roleMiddleware("admin"),updateStudent);


// // router.delete("/:id", authMiddleware,roleMiddleware("admin"),deleteStudent);

// router.post("/register",registerStudent);

// router.post("/login",loginStudent);

// export default router;