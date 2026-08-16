import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username : {
        type: String,
        trim: true,
        required: true
    },
    
    email : {
        type: String,
        trim: true,
        required: true,
        unique: true,
        lowercase: true
    },
    
    password : {
        type: String,
        trim: true,
        required: true,
    }
},
{
    timestamps: true
})

const user = mongoose.model("userAuth", userSchema);
export default user;