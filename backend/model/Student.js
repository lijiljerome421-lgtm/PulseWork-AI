import mongoose from "mongoose";
const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true
    },
    department:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true,
        min:18,max:50
    },

    password:{
        type:String,
        required:true
    },

    role:{
        type:String,
        enum:['admin','student'],
        default:'student'
    },

    imageURL:{
        type:String,
        default:""
    },

    imagePublicId:{
        type:String,
        default:""
    }

});
//to commmunicate with mongoDB e obj vech access cheyyum
const Student=mongoose.model('Student',studentSchema);
export default Student;