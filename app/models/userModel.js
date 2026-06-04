import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true , "Enter valid username"],
        unique: true
    },
    email: {
        type: String,
        required: [true , "Enter valid email"],
        unique: true,
    },
    password: {
        type: String,
        required: [true , "Enter valid passowrd"],
    },
    isAdmin: {
        type: Boolean,
        default: false,
    },
    isVarified: {
        type: Boolean,
        default: false
    },
    forgetPasswordToken: String,
    forgetPasswordTokenExpire: Date,
    varifyToken: String,
    varifyTokenExpire: Date,
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model("User" , userSchema);

export default User;


