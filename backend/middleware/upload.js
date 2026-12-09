import path from "path"
import multer from "multer"

const storage=multer.memoryStorage();
//for temp storage 

// const storage=multer.diskStorage({
//     destination:'uploads/',
//     filename:(req,file,cb )=>{
//         cb(null,Date.now()+'-'+path.extname(file.originalname));
//     }
// })

const fileFilter=(req,file,cb )=>{
    const allowed=['.jpeg','.png','.gif','.jpg']
    if(allowed.includes(path.extname(file.originalname).toLowerCase())){
        cb(null,true); //null bcox theres no error
    }else{
        cb(new Error("Invalid File Type"),false);
    }
}

const upload=multer({
    storage:storage,
    fileFilter:fileFilter,
    limits:{fileSize:2*1024*1024}
})

export default upload;