import mongoose from "mongoose";
const AcademicYearSchema=new mongoose.Schema({
    year:{
        type:String,
        required:true, 
    }, 
    isActive:{
        type:Boolean, 
        default:true, 
    }
}, {timestamps:true})


export default mongoose.models.AcademicYear||mongoose.model("AcademicYear", AcademicYearSchema)