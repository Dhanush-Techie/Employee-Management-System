import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:{"type":String,"required":true},
    email:{"type":String,"required":true},
    password:{"type":String,"required":true},
    role:{"type":String,enum:["admin","employee"],"required":true},
    crateAt:{"type":Date,"default":Date.now},
    updatedAt:{"type":Date,"default":Date.now},
    image:{"type":String},
})
const User=mongoose.model("User",userSchema)
export default User;