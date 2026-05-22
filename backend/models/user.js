import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        name:{type:String, required:true , trim:true},
        email:{type:String, required:true, unique:true,trim:true, lowercase:true},
        password:{type:string, required:true},
        avatar:{type:String, default:""},
        morningMotivation:{type:Boolean, default:false},
    }
)