import mongoose from "mongoose";

//Connect to Test database
export const connectTestDB=async()=>{

    const mongoURI=process.env.MONGO_URI;
    if(!mongoURI){
        throw new Error("Mongo_URI is missing")
    }

    await mongoose.connect(mongoURI,{
        serverSelectionTimeoutMS:10000
    });

    // await mongoose.connect(
    //     "mongodb://localhost:27017/Student_Management"
    // );

   console.log("Test Database Connected")
};

//Clear test data
export const clearTestDB=async()=>{
    await mongoose.connection.dropDatabase();
};

//Disconnect after testing
export const closeTestDB=async()=>{
    await mongoose.disconnect();
    console.log("Test Database Disconnected")
};
