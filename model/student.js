import mongoose from "mongoose";

const StudentSchema=new mongoose.Schema({
      first_name:{
        type:String, 
        required:true, 
        maxLength:100, 
    },
    last_name:{
          type:String, 
        required:true, 
        maxLength:100,
    } ,
    email:{
        type:String, 
        required:true, 
        unique:true, 
     
    }, 
    
    faculty:{
            type:mongoose.Schema.Types.ObjectId, 
            // type:String,
            ref:"Faculty",
            required:true, 

    }, 
    academic_year:{
        type:mongoose.Schema.Types.ObjectId,
        // type:String,
        ref:"AcademicYear",
        required:true, 
    },
    semester:{
        type:String, 
        default:"first", 
    }, 
    
    status:{
        type:Boolean,
        default:true, 
    }

    
}, {timestamps:true})




export default mongoose.models.Student||mongoose.model("Student", StudentSchema)