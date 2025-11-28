// import mongoose from "mongoose";
// import dotenv from 'dotenv';
// dotenv.config()
// const connectToDatabase = async ()=>{
//     try{
//         await mongoose.connect(process.env.MONGO_URL);
//         console.log("Database connected");
//     }
//     catch(error){
//         console.log(error);
//     }
// }
// export default connectToDatabase;

import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectToDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1);
    }
};

export default connectToDatabase;
