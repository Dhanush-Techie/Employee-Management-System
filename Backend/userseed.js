import user from "./models/User.js";
import bcrypt from "bcrypt";
import connectToDatabase from "./db/db.js";

const userregister = async () => {
    connectToDatabase()
    try{
        const hashedPassword = await bcrypt.hash("admin", 10);
        connectToDatabase();
        const newuser = new user({
            name :"Admin",
            email:"admin@gmail.com",
            password:hashedPassword,
            role:"admin",
        })
        await newuser.save();
    }
    catch(error){
        console.log(error);
    }

}
export default userregister();